import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Award, Eye, Lock, Medal, X } from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import { loadAcademyFile } from "./academyFiles.js";
import "./academy-learning.css";

const PdfViewer = lazy(() => import("./AcademyPdfViewer.jsx"));
const base = "/academy/operations";

function CertificateDetails({ fields }) {
  return <dl className="academy-certificate-details">{fields.map(([label, value]) => value && <div key={label}>
    <dt>{label}</dt><dd>{value}</dd>
  </div>)}</dl>;
}

function CertificateSample({ courseTitle }) {
  return <figure className="academy-certificate-sample" aria-label="Sample certificate">
    <div className="academy-certificate-brand"><img src="/logo.svg" alt="" width="24" height="24" /> MSPixelPulse Academy</div>
    <small className="academy-certificate-review">Sample / Review mode</small>
    <strong>Certificate of Completion</strong>
    <p className="academy-certificate-student">Student Name</p>
    <figcaption>{courseTitle}</figcaption>
    <CertificateDetails fields={[["Tutor", "Mahak Patel"], ["Completion date", "DD Month YYYY"], ["Certificate ID", "MSPA-XXXXXX"]]} />
    <div className="academy-certificate-contact">
      <a href="https://mspixelpulse.com">mspixelpulse.com</a>
      <a href="mailto:ceo@mspixelpulse.com">ceo@mspixelpulse.com</a>
    </div>
  </figure>;
}

export function CertificatePreview({ certificateId, onClose }) {
  const [source, setSource] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    let url;
    const endpoint = certificateId ? `/certificates/${certificateId}/preview` : "/certificate-sample";
    loadAcademyFile(base + endpoint, { signal: controller.signal }).then((file) => {
      if (!controller.signal.aborted) {
        url = URL.createObjectURL(file);
        setSource(url);
      }
    }).catch((failure) => {
      if (!controller.signal.aborted) setError(portalErrorMessage(failure, "certificate preview"));
    });
    return () => { controller.abort(); if (url) URL.revokeObjectURL(url); };
  }, [certificateId]);

  return <section className="academy-certificate-preview stack" aria-label="Certificate preview">
    <div className="academy-certificate-top">
      <h4>{certificateId ? "Certificate preview" : "Review mode · Sample certificate"}</h4>
      <button type="button" className="btn btn-outline" aria-label="Close certificate preview" onClick={onClose}>
        <X size={17} aria-hidden="true" />
      </button>
    </div>
    {error ? <p role="alert">{error}</p> : source ? <Suspense fallback={<p role="status">Opening certificate…</p>}>
      <PdfViewer source={source} label={certificateId ? "Certificate" : "Sample certificate"} />
    </Suspense> : <p role="status">Opening certificate…</p>}
  </section>;
}

export default function AcademyCertificates({ courseId }) {
  const [issued, setIssued] = useState([]);
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all([academyRequest(base + "/certificates"), academyRequest(base + "/certificate-progress")])
      .then(([records, progress]) => {
        if (!active) return;
        setIssued(records);
        setCourses(progress.courses);
      }).catch((failure) => { if (active) setError(portalErrorMessage(failure, "certificates")); });
    return () => { active = false; };
  }, [retry]);

  if (error) return <div className="stack"><p role="alert">{error}</p>
    <div><button className="btn btn-outline" type="button" onClick={() => { setError(""); setRetry(retry + 1); }}>Retry certificates</button></div>
  </div>;
  if (!courses) return <p role="status">Loading certificates…</p>;
  const earned = new Map(issued.map((item) => [item.id, item]));
  const available = [...courses, ...issued.filter((item) => !courses.some((course) => course.certificateId === item.id))
    .map((item) => ({ courseId: item.course_id, courseTitle: item.course_title, certificateId: item.id, state: "issued" }))];
  const visible = courseId ? available.filter((course) => course.courseId === courseId) : available;
  if (!visible.length) return <p className="academy-library-empty">Certificates will appear here for your eligible courses.</p>;

  return <div className="academy-certificates stack">{visible.map((course) => {
    const { certificateId, courseTitle, completedQuizzes, totalQuizzes, deliveryStatus, state } = course;
    const id = certificateId || course.courseId;
    const record = earned.get(certificateId);
    const ready = Boolean(certificateId);
    return <article className="academy-certificate-card stack" key={id}>
      <div className="academy-certificate-top">
        <span className="academy-library-mark" aria-hidden="true">{ready ? <Medal size={24} /> : <Award size={24} />}</span>
        <div>
          <p className="academy-certificate-state">{ready ? "Certificate earned" : state === "processing" ? "Preparing your certificate" : "Review mode"}</p>
          <h3>{courseTitle}</h3>
        </div>
      </div>
      {ready ? <div className="stack">
        <CertificateDetails fields={[["Learner", record?.recipient_name], ["Tutor", record?.tutor_name],
          ["Certificate ID", record?.number]]} />
        {deliveryStatus === "sent" && <small>Your certificate was emailed to your student address.</small>}
        {deliveryStatus === "pending" && <small>Your certificate is ready here. Email delivery is pending.</small>}
        {deliveryStatus === "blocked" && <small>Your certificate is ready here. Ask your tutor for help with email delivery.</small>}
      </div> :
        <div className="academy-certificate-progress">
          {state === "review" && <CertificateSample courseTitle={courseTitle} />}
          <div className="academy-certificate-quizzes"><Lock size={16} aria-hidden="true" />
            {totalQuizzes ? `${completedQuizzes} of ${totalQuizzes} quizzes submitted` : "Finish the course to earn your certificate"}
          </div>
          {Boolean(totalQuizzes) && <progress aria-label="Quizzes submitted" max={totalQuizzes} value={completedQuizzes} />}
          <p>{state === "processing" ? "Check back shortly. We’ll email your certificate when it’s ready." :
            state === "delivery_review" ? "Ask your tutor for help with your certificate." :
            "Your name and completion date appear after you finish."}</p>
        </div>}
      <div className="academy-certificate-actions">
        <button type="button" className="btn btn-outline" aria-expanded={preview === id} onClick={() => setPreview(preview === id ? null : id)}>
          <Eye size={17} aria-hidden="true" /> {ready ? "View certificate" : "Preview sample"}
        </button>
        {!ready && state !== "processing" && <Link className="btn btn-primary" to={"/student/learning?" + new URLSearchParams({ course: course.courseId })}>
          Continue learning
        </Link>}
      </div>
      {preview === id && <CertificatePreview key={id} certificateId={certificateId} onClose={() => setPreview(null)} />}
    </article>;
  })}</div>;
}
