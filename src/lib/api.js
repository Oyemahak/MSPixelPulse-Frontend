// src/lib/api.js

/*
 * MSPixelPulse API client
 *
 * Production:
 *   VITE_API_BASE=https://api.mspixelpulse.com/api
 *
 * Development:
 *   defaults to http://localhost:4000/api
 */

const IS_DEV = import.meta.env?.DEV === true;

const configuredBase = import.meta.env?.VITE_API_BASE
  ?.trim()
  .replace(/\/+$/, "");

export const API_BASE =
  configuredBase || (IS_DEV
    ? "http://localhost:4000/api"
    : "https://api.mspixelpulse.com/api");

/* ---------------------------------------------------------
   Core helpers
   --------------------------------------------------------- */

function apiRoot() {
  return API_BASE.replace(/\/api$/, "");
}

export function getToken() {
  try {
    const raw = localStorage.getItem("auth");

    if (!raw) return "";

    return JSON.parse(raw)?.token || "";
  } catch {
    return "";
  }
}

function errorFromResponse(data, status) {
  const message =
    (data && (data.message || data.error)) ||
    `HTTP ${status}`;

  const error = new Error(message);

  error.status = status;
  error.data = data;

  return error;
}

async function readResponse(res) {
  const contentType =
    res.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return res.json().catch(() => ({}));
  }

  return res.text();
}

async function http(
  path,
  {
    method = "GET",
    body,
    headers,
    keepalive = false,
    signal,
  } = {},
) {
  const token = getToken();

  const requestHeaders = {
    "Content-Type": "application/json",
    ...(headers || {}),
  };

  if (token) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    keepalive,
    signal,
    headers: requestHeaders,
    credentials: "include",
    body:
      body !== undefined
        ? JSON.stringify(body)
        : undefined,
  });

  const data = await readResponse(res);

  if (!res.ok) {
    throw errorFromResponse(data, res.status);
  }

  return data;
}

async function multipart(
  path,
  formData,
  {
    method = "POST",
  } = {},
) {
  const token = getToken();

  const headers = {};

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  /*
   * Do not manually set Content-Type here.
   * fetch() must add the multipart boundary itself.
   */
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    credentials: "include",
    headers,
    body: formData,
  });

  const data = await readResponse(res);

  if (!res.ok) {
    throw errorFromResponse(data, res.status);
  }

  return data;
}

function qs(obj = {}) {
  const query = Object.entries(obj)
    .filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        value !== "",
    )
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(value)}`,
    )
    .join("&");

  return query ? `?${query}` : "";
}

/* ---------------------------------------------------------
   Health
   --------------------------------------------------------- */

export async function pingApi({
  timeoutMs = 4000,
} = {}) {
  const url = `${apiRoot()}/health`;

  const controller = new AbortController();

  const timeout = setTimeout(
    () => controller.abort(),
    timeoutMs,
  );

  try {
    await fetch(url, {
      cache: "no-store",
      signal: controller.signal,
      credentials: "omit",
    });

    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export async function ensureAwake({
  attempts = 6,
} = {}) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const ok = await pingApi({
      timeoutMs: 4500,
    });

    if (ok) return true;

    await new Promise((resolve) =>
      setTimeout(
        resolve,
        500 * Math.max(1, 2 ** attempt),
      ),
    );
  }

  return false;
}

/* ---------------------------------------------------------
   Google Drive resumable uploads

   Used for larger project files that should not travel
   through the Vercel Function request body.

   Avatar upload intentionally does NOT use this helper.
   Avatars use /users/me/avatar through the backend because
   they are capped below the Vercel request limit.
   --------------------------------------------------------- */

async function directGoogleUpload(
  file,
  {
    purpose,
    projectId = "",
    requirementField = "",
    onStage,
  } = {},
) {
  let session;

  try {
    onStage?.("session", file);

    session = await http(
      "/files/upload-session",
      {
        method: "POST",
        body: {
          name: file.name,
          type:
            file.type ||
            "application/octet-stream",
          size: file.size,
          purpose,
          projectId,
          requirementField,
        },
      },
    );
  } catch (cause) {
    cause.uploadStage = "session";
    throw cause;
  }

  const upload = session?.upload;

  if (
    !upload?.url ||
    !upload?.completionToken
  ) {
    const error = new Error(
      "Upload session could not be created. Please try again.",
    );
    error.uploadStage = "session";
    throw error;
  }

  let response;

  try {
    onStage?.("upload", file);

    response = await fetch(
      upload.url,
      {
        method: upload.method || "PUT",

        headers: {
          ...(upload.headers || {}),
          "Content-Type":
            file.type ||
            "application/octet-stream",
        },

        body: file,

        credentials: "omit",
      },
    );
  } catch (cause) {
    const error = new Error(
      "Upload failed while sending the file. Check your connection and try again.",
    );
    error.uploadStage = "upload";
    error.cause = cause;
    throw error;
  }

  const result = await response
    .json()
    .catch(() => ({}));

  if (
    !response.ok ||
    !result?.id
  ) {
    const error = new Error(
      [404, 410].includes(response.status)
        ? "Upload session expired. Select the file again and retry."
        : "Upload failed while sending the file. Please try again.",
    );

    error.status = response.status;
    error.uploadStage = "upload";

    throw error;
  }

  try {
    onStage?.("complete", file);

    return await http(
      "/files/upload-complete",
      {
        method: "POST",
        body: {
          driveFileId: result.id,
          completionToken:
            upload.completionToken,
        },
      },
    );
  } catch (cause) {
    cause.uploadStage = "complete";
    throw cause;
  }
}

/* ---------------------------------------------------------
   Authentication
   --------------------------------------------------------- */

export const auth = {
  login: (email, password) =>
    http("/auth/login", {
      method: "POST",
      body: {
        email,
        password,
      },
    }),

  logout: () =>
    http("/auth/logout", {
      method: "POST",
    }),

  me: () =>
    http("/auth/me"),

  register: async (payload) => {
    try {
      return await http(
        "/auth/register",
        {
          method: "POST",
          body: payload,
        },
      );
    } catch (error) {
      /*
       * Temporary compatibility with older deployments.
       * We will remove this during the final API cleanup
       * once every production route is audited.
       */
      if (error?.status === 404) {
        return http("/register", {
          method: "POST",
          body: payload,
        });
      }

      throw error;
    }
  },
};

/* ---------------------------------------------------------
   Admin
   --------------------------------------------------------- */

export const academy = {
  courses: () => http("/academy/courses"),
  createCourse: (course) => http("/academy/courses", { method: "POST", body: course }),
  async sendMaterial(path, file, options = {}) {
    const session = await http(path + "/upload", {
      method: "POST", body: { name: file.name, size: file.size, ...options },
    });
    const response = await fetch(session.url, {
      method: "PUT",
      headers: { "Content-Type": session.mimeType },
      credentials: "omit",
      body: file,
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.id) throw new Error("The file did not reach Google Drive. Try again.");
    return { token: session.token, driveId: result.id };
  },
  finishMaterial: (path, upload) => http(path + "/complete", { method: "POST", body: upload }),
  async materialBlob(path, file, { preview = false, signal } = {}) {
    const token = getToken();
    const response = await fetch(API_BASE + path + "/" + file.id + (preview ? "/preview" : "/download"), {
      headers: token ? { Authorization: "Bearer " + token } : {},
      credentials: "include",
      signal,
    });
    if (!response.ok) throw errorFromResponse(await readResponse(response), response.status);
    return response.blob();
  },
  async downloadMaterial(path, file) {
    const objectUrl = URL.createObjectURL(await academy.materialBlob(path, file));
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = file.name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
  },
};

export const admin = {
  users: (q = "") =>
    http(
      `/admin/users${
        q
          ? `?q=${encodeURIComponent(q)}`
          : ""
      }`,
    ),

  user: (id) =>
    http(`/admin/users/${id}`),

  createUser: (payload) =>
    http("/admin/users", {
      method: "POST",
      body: payload,
    }),

  updateUser: (id, payload) =>
    http(`/admin/users/${id}`, {
      method: "PATCH",
      body: payload,
    }),

  setUserPassword: (
    id,
    password,
  ) =>
    http(
      `/admin/users/${id}/password`,
      {
        method: "PATCH",
        body: {
          password,
        },
      },
    ),

  deleteUser: (id) =>
    http(`/admin/users/${id}`, {
      method: "DELETE",
    }),

  pending: () =>
    http(
      "/admin/users?status=pending",
    ),

  approveUser: (id) =>
    http(
      `/admin/users/${id}/approve`,
      {
        method: "PATCH",
      },
    ),

  rejectUser: (id) =>
    http(
      `/admin/users/${id}/reject`,
      {
        method: "PATCH",
      },
    ),

  stats: () =>
    http("/admin/stats"),

  leads: (params = {}) =>
    http(
      `/admin/leads${qs(params)}`,
    ),

  // Server-side lead counts (no names, emails or messages). 404 until the
  // backend that adds it is deployed; /admin/growth falls back in that case.
  leadStats: () =>
    http("/admin/leads/stats"),

  // Pass a status string, or an object such as { status } or
  // { notes, nextFollowUpAt } (the two follow-up fields are always sent together).
  updateLead: (id, change) =>
    http(`/admin/leads/${id}`, {
      method: "PATCH",
      body:
        typeof change === "string"
          ? { status: change }
          : change,
    }),

  archiveLead: (id) =>
    http(`/admin/leads/${id}`, {
      method: "DELETE",
    }),

  testimonials: () =>
    http("/admin/testimonials"),

  // change: { status } and/or { display: { name, roleBusiness, project, text } }
  updateTestimonial: (id, change) =>
    http(
      `/admin/testimonials/${encodeURIComponent(
        id,
      )}`,
      {
        method: "PATCH",
        body: change,
      },
    ),

  content: (kind) =>
    http(
      `/admin/content/${encodeURIComponent(
        kind,
      )}`,
    ),

  createContent: (
    kind,
    payload,
  ) =>
    http(
      `/admin/content/${encodeURIComponent(
        kind,
      )}`,
      {
        method: "POST",
        body: payload,
      },
    ),

  updateContent: (
    kind,
    id,
    payload,
  ) =>
    http(
      `/admin/content/${encodeURIComponent(
        kind,
      )}/${id}`,
      {
        method: "PATCH",
        body: payload,
      },
    ),

  archiveContent: (
    kind,
    id,
  ) =>
    http(
      `/admin/content/${encodeURIComponent(
        kind,
      )}/${id}`,
      {
        method: "DELETE",
      },
    ),
};

/* ---------------------------------------------------------
   Projects
   --------------------------------------------------------- */

export const projects = {
  list: (params = {}) =>
    http(
      `/projects${qs(params)}`,
    ),

  one: (id) =>
    http(`/projects/${id}`),

  create: (payload) =>
    http("/projects", {
      method: "POST",
      body: payload,
    }),

  update: (id, payload) =>
    http(`/projects/${id}`, {
      method: "PATCH",
      body: payload,
    }),

  remove: (id) =>
    http(`/projects/${id}`, {
      method: "DELETE",
    }),

  archive: (id) =>
    http(
      `/projects/${id}/archive`,
      {
        method: "PATCH",
      },
    ),

  publish: (
    id,
    published,
  ) =>
    http(
      `/projects/${id}/publish`,
      {
        method: "PATCH",
        body: {
          published,
        },
      },
    ),

  feature: (
    id,
    featured,
  ) =>
    http(
      `/projects/${id}/feature`,
      {
        method: "PATCH",
        body: {
          featured,
        },
      },
    ),

  deleteCover: (id) =>
    http(
      `/projects/${id}/cover`,
      {
        method: "DELETE",
      },
    ),

  addEvidence: (
    id,
    entry,
  ) =>
    http(
      `/projects/${id}/evidence`,
      {
        method: "POST",
        body: entry,
      },
    ),

  listAnnouncements: (id) =>
    http(
      `/projects/${id}/announcements`,
    ),

  createAnnouncement: (
    id,
    payload,
  ) =>
    http(
      `/projects/${id}/announcements`,
      {
        method: "POST",
        body: payload,
      },
    ),

  deleteAnnouncement: (
    id,
    index,
  ) =>
    http(
      `/projects/${id}/announcements/${index}`,
      {
        method: "DELETE",
      },
    ),
};

/* ---------------------------------------------------------
   Public portfolio
   --------------------------------------------------------- */

export const portfolio = {
  list: (params = {}) =>
    http(
      `/public/projects${qs(params)}`,
    ),

  one: (slug) =>
    http(
      `/public/projects/${encodeURIComponent(
        slug,
      )}`,
    ),
};

export const siteContent = {
  list: (kind) =>
    http(
      `/content/${encodeURIComponent(
        kind,
      )}`,
    ),
};

/* ---------------------------------------------------------
   Client testimonials (public)
   --------------------------------------------------------- */

export const testimonials = {
  // Approved and consented testimonials only.
  list: ({ signal } = {}) =>
    http("/testimonials", { signal }),

  // Stored as pending; nothing is published until an Administrator approves it.
  submit: (payload) =>
    http("/testimonials", {
      method: "POST",
      body: payload,
    }),
};

/* ---------------------------------------------------------
   Debug
   --------------------------------------------------------- */

export const debug = {
  seedBasic: () =>
    http("/debug/seed-basic", {
      method: "POST",
    }),

  resetBasic: () =>
    http("/debug/reset-basic", {
      method: "POST",
    }),
};

/* ---------------------------------------------------------
   Directory
   --------------------------------------------------------- */

export const directory = {
  list: () =>
    http("/directory"),
};

/* ---------------------------------------------------------
   Direct messages
   --------------------------------------------------------- */

export const dm = {
  open: (peerId) =>
    http("/dm/open", {
      method: "POST",
      body: {
        peerId,
      },
    }),

  threads: () =>
    http("/dm/threads"),

  get: (
    threadId,
    {
      before,
      limit = 50,
    } = {},
  ) =>
    http(
      `/dm/threads/${threadId}/messages${qs(
        {
          before,
          limit,
        },
      )}`,
    ),

  send: (
    threadId,
    {
      text,
      attachments,
    },
  ) =>
    http(
      `/dm/threads/${threadId}/messages`,
      {
        method: "POST",
        body: {
          text,
          attachments,
        },
      },
    ),
};

/* ---------------------------------------------------------
   Project rooms
   --------------------------------------------------------- */

export const rooms = {
  get: (
    projectId,
    {
      before,
      limit = 50,
    } = {},
  ) =>
    http(
      `/rooms/${projectId}/messages${qs(
        {
          before,
          limit,
        },
      )}`,
    ),

  send: (
    projectId,
    {
      text,
      attachments,
    },
  ) =>
    http(
      `/rooms/${projectId}/messages`,
      {
        method: "POST",
        body: {
          text,
          attachments,
        },
      },
    ),
};

/* ---------------------------------------------------------
   Requirements

   Larger requirement documents continue to use the
   resumable Google Drive flow. We will audit this route
   separately before removing the legacy fallback.
   --------------------------------------------------------- */

export const requirements = {
  get: (projectId) =>
    http(
      `/projects/${projectId}/requirements`,
    ),

  async upsert(
    projectId,
    payload,
    {
      onStage,
    } = {},
  ) {
    const uploadOne = (
      file,
      requirementField,
    ) =>
      directGoogleUpload(file, {
        purpose: "requirement",
        projectId,
        requirementField,
        onStage,
      }).then(
        (result) =>
          result.file,
      );

    try {
      const uploadedFiles = {
        supporting: [],
        pageFiles: {},
      };

      if (
        payload.files?.logo
      ) {
        uploadedFiles.logo =
          await uploadOne(
            payload.files.logo,
            "logo",
          );
      }

      if (
        payload.files?.brief
      ) {
        uploadedFiles.brief =
          await uploadOne(
            payload.files.brief,
            "brief",
          );
      }

      for (
        const file of
        payload.files
          ?.supporting || []
      ) {
        uploadedFiles.supporting.push(
          await uploadOne(
            file,
            "supporting",
          ),
        );
      }

      for (
        const [
          name,
          list,
        ] of Object.entries(
          payload.files
            ?.pageFiles || {},
        )
      ) {
        uploadedFiles.pageFiles[
          name
        ] = [];

        for (
          const file of
          list || []
        ) {
          uploadedFiles.pageFiles[
            name
          ].push(
            await uploadOne(
              file,
              `page:${name}`,
            ),
          );
        }
      }

      onStage?.("save");

      return http(
        `/projects/${projectId}/requirements`,
        {
          method: "PUT",
          body: {
            pages:
              payload.pages ||
              [],
            uploadedFiles,
          },
        },
      );
    } catch (error) {
      /*
       * Leave rollback behavior in place until the project
       * file migration path is verified end-to-end.
       */
      if (
        error?.status !== 409
      ) {
        throw error;
      }
    }

    const token =
      getToken();

    const headers =
      token
        ? {
            Authorization:
              `Bearer ${token}`,
          }
        : undefined;

    const formData =
      new FormData();

    formData.append(
      "replace",
      "true",
    );

    formData.append(
      "pages",
      JSON.stringify(
        payload.pages ||
          [],
      ),
    );

    if (
      payload.files?.logo
    ) {
      formData.append(
        "logo",
        payload.files.logo,
      );
    }

    if (
      payload.files?.brief
    ) {
      formData.append(
        "brief",
        payload.files.brief,
      );
    }

    (
      payload.files
        ?.supporting || []
    ).forEach((file) =>
      formData.append(
        "supporting",
        file,
      ),
    );

    if (
      payload.files
        ?.pageFiles
    ) {
      for (
        const [
          name,
          list,
        ] of Object.entries(
          payload.files.pageFiles,
        )
      ) {
        (
          list || []
        ).forEach(
          (file) =>
            formData.append(
              `pageFiles[${name}]`,
              file,
            ),
        );
      }
    }

    const res = await fetch(
      `${API_BASE}/projects/${projectId}/requirements`,
      {
        method: "PUT",
        credentials:
          "include",
        headers,
        body: formData,
      },
    );

    const data =
      await readResponse(
        res,
      );

    if (!res.ok) {
      throw errorFromResponse(
        data,
        res.status,
      );
    }

    return data;
  },

  setReview: (
    projectId,
    reviewed,
  ) =>
    http(
      `/projects/${projectId}/requirements/review`,
      {
        method: "PATCH",
        body: {
          reviewed,
        },
      },
    ),

  remove: (projectId) =>
    http(
      `/projects/${projectId}/requirements`,
      {
        method: "DELETE",
      },
    ),
};

/* ---------------------------------------------------------
   Project files

   Larger files continue through the resumable Drive flow.
   The temporary fallback stays until the backend file route
   is cleaned in the next stage.
   --------------------------------------------------------- */

export const files = {
  upload: async (
    file,
    {
      purpose,
      projectId,
      requirementField,
    } = {},
  ) => {
    try {
      return await directGoogleUpload(
        file,
        {
          purpose,
          projectId,
          requirementField,
        },
      );
    } catch (error) {
      if (
        error?.status !== 409
      ) {
        throw error;
      }
    }

    const token =
      getToken();

    const headers =
      token
        ? {
            Authorization:
              `Bearer ${token}`,
          }
        : undefined;

    const formData =
      new FormData();

    formData.append(
      "file",
      file,
    );

    formData.append(
      "purpose",
      purpose || "",
    );

    formData.append(
      "projectId",
      projectId || "",
    );

    const res = await fetch(
      `${API_BASE}/files/upload`,
      {
        method: "POST",
        credentials:
          "include",
        headers,
        body: formData,
      },
    );

    const data =
      await readResponse(
        res,
      );

    if (!res.ok) {
      throw errorFromResponse(
        data,
        res.status,
      );
    }

    return data;
  },
};

/* ---------------------------------------------------------
   Invoices
   --------------------------------------------------------- */

export const invoices = {
  all: () =>
    http("/invoices"),

  receipts: () =>
    http("/receipts"),

  nextNumber: () =>
    http("/invoices/next-number"),

  settings: () =>
    http("/invoice-settings"),

  updateSettings: (payload) =>
    http("/invoice-settings", {
      method: "PATCH",
      body: payload,
    }),

  list: (projectId) =>
    http(
      `/projects/${projectId}/invoices`,
    ),

  create: (
    projectId,
    payload,
  ) =>
    http(
      `/projects/${projectId}/invoices`,
      {
        method: "POST",
        body: payload,
      },
    ),

  updateStatus: (
    projectId,
    invoiceId,
    status,
  ) =>
    http(
      `/projects/${projectId}/invoices/${invoiceId}`,
      {
        method: "PATCH",
        body: {
          status,
        },
      },
    ),

  update: (
    projectId,
    invoiceId,
    payload,
  ) =>
    http(
      `/projects/${projectId}/invoices/${invoiceId}`,
      {
        method: "PATCH",
        body: payload,
      },
    ),

  recordPayment: (projectId, invoiceId, payload) =>
    http(`/projects/${projectId}/invoices/${invoiceId}/payments`, {
      method: "POST",
      body: payload,
    }),

  voidReceipt: (receiptId, reason) =>
    http(`/receipts/${receiptId}/void`, {
      method: "PATCH",
      body: { reason },
    }),

  async upload(
    file,
    {
      projectId,
      kind,
      invoiceId = "",
      invoice = {},
      onProgress,
    } = {},
  ) {
    if (!file || !projectId || !kind) {
      throw new Error("Select an invoice file and project.");
    }

    const extension = String(file.name || "")
      .split(".")
      .pop()
      ?.toLowerCase();
    const typeByExtension = {
      pdf: "application/pdf",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      png: "image/png",
      webp: "image/webp",
    };
    const contentType = file.type || typeByExtension[extension] || "";
    const allowedTypes = new Set(Object.values(typeByExtension));
    const maxBytes = 15 * 1024 * 1024;

    if (!allowedTypes.has(contentType)) {
      const error = new Error("Invoice must be a PDF, JPG, PNG, or WebP file.");
      error.status = 415;
      throw error;
    }

    if (!Number.isFinite(file.size) || file.size <= 0 || file.size > maxBytes) {
      const error = new Error("Invoice must be 15 MB or smaller.");
      error.status = 413;
      throw error;
    }

    const session = await http(
      `/projects/${projectId}/invoices/upload-session`,
      {
        method: "POST",
        body: {
          name: file.name,
          type: contentType,
          size: file.size,
          kind,
          invoiceId,
          invoice,
        },
      },
    );
    const token = session?.upload?.token;
    const chunkSize = Number(session?.upload?.chunkSize || 2 * 1024 * 1024);

    if (!token || !Number.isFinite(chunkSize) || chunkSize <= 0) {
      throw new Error("Invoice upload session could not be created.");
    }

    let offset = 0;

    while (offset < file.size) {
      const endExclusive = Math.min(offset + chunkSize, file.size);
      const chunk = file.slice(offset, endExclusive);
      const authToken = getToken();
      const headers = {
        "Content-Type": "application/octet-stream",
        "Content-Range": `bytes ${offset}-${endExclusive - 1}/${file.size}`,
        "X-Upload-Token": token,
      };

      if (authToken) headers.Authorization = `Bearer ${authToken}`;

      const response = await fetch(
        `${API_BASE}/projects/${projectId}/invoices/upload-chunk`,
        {
          method: "POST",
          credentials: "include",
          headers,
          body: chunk,
        },
      );
      const data = await readResponse(response);

      if (!response.ok) {
        throw errorFromResponse(data, response.status);
      }

      if (data?.complete && data?.invoice) {
        onProgress?.(100);
        return data;
      }

      const nextOffset = Number(data?.nextOffset || endExclusive);

      if (!Number.isFinite(nextOffset) || nextOffset <= offset || nextOffset > file.size) {
        throw new Error("Invoice upload did not advance. Please try again.");
      }

      offset = nextOffset;
      onProgress?.(Math.min(99, Math.round((offset / file.size) * 100)));
    }

    throw new Error("Invoice upload did not complete. Please try again.");
  },

  remove: (
    projectId,
    invoiceId,
  ) =>
    http(
      `/projects/${projectId}/invoices/${invoiceId}`,
      {
        method: "DELETE",
      },
    ),
};

/* ---------------------------------------------------------
   Role-aware portal notifications
   --------------------------------------------------------- */

export const notifications = {
  list: (params = {}) => http(`/notifications${qs(params)}`),
  markRead: (notificationId) => http(`/notifications/${notificationId}/read`, { method: "PATCH" }),
  markAllRead: () => http("/notifications/read-all", { method: "PATCH" }),
  settings: () => http("/notifications/settings/operational"),
  updateSettings: (emailCategories) => http("/notifications/settings/operational", {
    method: "PATCH",
    body: { emailCategories },
  }),
};

/* ---------------------------------------------------------
   User profile

   Avatar upload is intentionally backend-mediated.

   This avoids the failing browser -> Google resumable PUT
   observed in production and keeps Google credentials and
   storage implementation completely server-side.

   Backend currently limits avatar uploads to 4 MB.
   --------------------------------------------------------- */

export const users = {
  me: () =>
    http("/users/me"),

  updateMe: (payload, { keepalive = false } = {}) =>
    http("/users/me", {
      method: "PATCH",
      body: payload,
      keepalive,
    }),

  async uploadMyAvatar(
    file,
  ) {
    if (!file) {
      throw new Error(
        "Please select an image.",
      );
    }

    const allowedTypes =
      new Set([
        "image/jpeg",
        "image/png",
        "image/webp",
      ]);

    if (
      !allowedTypes.has(
        file.type,
      )
    ) {
      const error =
        new Error(
          "Avatar must be a JPG, PNG, or WebP image.",
        );

      error.status = 415;

      throw error;
    }

    const maxBytes =
      4 * 1024 * 1024;

    if (
      !Number.isFinite(
        file.size,
      ) ||
      file.size <= 0 ||
      file.size >
        maxBytes
    ) {
      const error =
        new Error(
          "Avatar must be smaller than 4 MB.",
        );

      error.status = 413;

      throw error;
    }

    const formData =
      new FormData();

    formData.append(
      "avatar",
      file,
    );

    return multipart(
      "/users/me/avatar",
      formData,
      {
        method: "POST",
      },
    );
  },

  deleteMyAvatar: () =>
    http(
      "/users/me/avatar",
      {
        method: "DELETE",
      },
    ),
};

/* ---------------------------------------------------------
   Support
   --------------------------------------------------------- */

export const supportTickets = {
  list: () =>
    http("/support"),

  one: (ticketId) =>
    http(
      `/support/${ticketId}`,
    ),

  create: (payload) =>
    http("/support", {
      method: "POST",
      body: payload,
    }),

  reply: (
    ticketId,
    message,
  ) =>
    http(
      `/support/${ticketId}/replies`,
      {
        method: "POST",
        body: {
          message,
        },
      },
    ),

  updateStatus: (
    ticketId,
    status,
  ) =>
    http(
      `/support/${ticketId}`,
      {
        method: "PATCH",
        body: {
          status,
        },
      },
    ),
};

/* ---------------------------------------------------------
   Portal error messages
   --------------------------------------------------------- */

export function portalErrorMessage(
  error,
  resource = "resource",
) {
  if (
    typeof navigator !== "undefined" &&
    navigator.onLine === false
  ) {
    return "Network unavailable. Reconnect and try again.";
  }

  if (error?.uploadStage === "session") {
    return error?.message || "Unable to start the upload. Please try again.";
  }

  if (error?.uploadStage === "upload") {
    return error?.message || "Upload failed. Check your connection and try again.";
  }

  if (error?.uploadStage === "complete") {
    return error?.message || "The file uploaded, but could not be finalized. Please try again.";
  }

  if (
    error?.status === 403
  ) {
    return `You don't have access to this ${resource}.`;
  }

  if (
    error?.status === 404
  ) {
    const title =
      `${resource[0]?.toUpperCase() || "R"}${resource.slice(1)}`;

    return `${title} not found.`;
  }

  if (
    error?.status >= 500
  ) {
    return error?.message || "Unable to complete the request. Please try again.";
  }

  if (
    error instanceof TypeError
  ) {
    return "Network unavailable. Check your connection and try again.";
  }

  return (
    error?.message ||
    "Something went wrong. Please try again."
  );
}

export { http as academyRequest };
