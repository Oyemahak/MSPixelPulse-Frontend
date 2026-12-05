import { useState } from "react";
import { Receipt } from "lucide-react";

const money = (cents) => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(cents / 100);
const date = (value) => new Intl.DateTimeFormat("en-CA", { dateStyle: "medium", timeZone: "America/Toronto" }).format(new Date(value));
const labels = { paid: "Paid", partial: "Partially paid", unpaid: "Unpaid" };

function RecordPayment({ session, busy, request }) {
  const [status, setStatus] = useState(session.outstanding_cents ? "paid" : "unpaid");
  const [requestId, setRequestId] = useState(() => crypto.randomUUID());
  const remaining = session.outstanding_cents;
  const correction = status === "unpaid";

  async function submit(event) {
    event.preventDefault();
    if (correction && !window.confirm("Reverse the recorded transfers for this class?")) return;
    const form = new FormData(event.currentTarget);
    const body = { id: requestId, status, paidAt: form.get("date"),
      amountCents: form.has("amount") ? Math.round(Number(form.get("amount")) * 100) : undefined,
      reason: form.get("reason"),
    };
    const path = "/academy/operations/session-payments/" + session.session_id + "/" + encodeURIComponent(session.student_id);
    if (await request(path, "PUT", body)) setRequestId(crypto.randomUUID());
  }

  return <details className="academy-disclosure">
    <summary>{session.status === "paid" ? "Correct payment record" : "Record payment"}</summary>
    <form className="stack" onSubmit={submit} onChange={() => setRequestId(crypto.randomUUID())}>
      <label className="form-field"><span className="form-label">Payment status</span>
        <select className="form-input" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="paid" disabled={!remaining}>Paid</option>
          <option value="partial" disabled={remaining <= 1}>Partially paid</option>
          <option value="unpaid" disabled={!session.paid_cents}>Unpaid</option>
        </select></label>
      {correction ? <label className="form-field"><span className="form-label">Reason for correction</span>
        <input className="form-input" name="reason" required maxLength={500} /></label> : <>
        {status === "partial" ? <label className="form-field"><span className="form-label">Amount received (CAD)</span>
          <input className="form-input" name="amount" type="number" min=".01" max={(remaining - 1) / 100} step=".01" required /></label>
          : <p>Amount received {money(remaining)}</p>}
        <label className="form-field"><span className="form-label">Payment date</span>
          <input className="form-input" name="date" type="date" required defaultValue={new Intl.DateTimeFormat("en-CA", {
            year: "numeric", month: "2-digit", day: "2-digit", timeZone: "America/Toronto",
          }).format(new Date())} /></label>
        <p>Interac e-Transfer</p>
      </>}
      <div><button className="btn btn-primary" disabled={busy || (correction ? !session.paid_cents : !remaining)}>
        {correction ? "Mark unpaid" : "Record received transfer"}
      </button></div>
    </form>
  </details>;
}

export default function AcademySessionPayments({ data, role, people, busy, request }) {
  const { sessions, totals } = data;
  const staff = role === "admin";
  return <section className="stack" aria-label="Session payments">
    <dl className="academy-studio-grid">
      {[["billed_cents", "Billed"], ["paid_cents", "Paid"], ["outstanding_cents", "Outstanding"]].map(([key, label]) =>
        <div className="card card-pad-lg stack" key={key}><dt>{label}</dt><dd><strong>{money(totals[key])}</strong></dd></div>)}
    </dl>
    {!sessions.length && <div className="card card-pad-lg"><p>No billable classes yet.</p></div>}
    {sessions.map((session) => <article key={session.session_id + ":" + session.student_id} className="card card-pad-lg stack">
      <header className="academy-course-header">
        <Receipt size={19} aria-hidden="true" />
        <div><h3>{session.title || session.course_title}</h3>
          <p>{date(session.starts_at)} · {session.actual_minutes} min
            {staff && people[session.student_id] ? " · " + people[session.student_id] : ""}</p></div>
        <span className="academy-status">{labels[session.status]}</span>
      </header>
      <p>{money(session.billed_cents)} billed · {money(session.paid_cents)} paid · {money(session.outstanding_cents)} due</p>
      {session.payments.length > 0 && <ul className="stack">
        {session.payments.map((payment) =>
          <li key={payment.id}>{money(payment.amount_cents)} · {payment.paid_at} · Interac e-Transfer</li>)}
      </ul>}
      {staff && session.billed_cents > 0 && <RecordPayment key={session.status} session={session} busy={busy} request={request} />}
    </article>)}
  </section>;
}
