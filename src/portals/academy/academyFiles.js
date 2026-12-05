import { API_BASE } from "@/lib/api.js";

export async function downloadAcademyFile(path, filename, body) {
  const token = JSON.parse(localStorage.getItem("auth") || "{}").token;
  const response = await fetch(API_BASE + path, {
    method: body ? "POST" : "GET", credentials: "include",
    headers: {
      ...(token && { Authorization: "Bearer " + token }),
      ...(body && { "Content-Type": "application/json" }),
    },
    ...(body && { body: JSON.stringify(body) }),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "The file could not be downloaded.");
  }
  const source = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = source;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(source), 30000);
}
