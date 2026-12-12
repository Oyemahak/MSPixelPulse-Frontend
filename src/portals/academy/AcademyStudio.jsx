import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft, ArrowUp, BookOpen, Check, CircleAlert, Ellipsis, Eye, History, LoaderCircle, MessageCircleQuestionMark, MessageSquarePlus,
  PanelLeftClose, PanelLeftOpen, Paperclip, Pencil, RefreshCw, RotateCcw, ShieldCheck, SlidersHorizontal, Sparkles, Square, Trash2, X,
} from "lucide-react";
import { academyRequest, portalErrorMessage } from "@/lib/api.js";
import AcademyStudioReview from "./AcademyStudioReview.jsx";
import {
  actionKinds, actionSummary, confirmationText, keepsProgress, needsConfirmation, stateLabels, studioExamples, studioModes,
} from "./academyStudioModel.js";
import "./academy.css";
import "./academy-studio.css";

const usd = (cents) => new Intl.NumberFormat("en-CA", { style: "currency", currency: "USD" }).format(cents / 100);
const contextKinds = ["module", "lesson", "assignment", "quiz"];

function IconButton({ icon, label, className = "", ...props }) {
  const Icon = icon;
  return <button type="button" className={"academy-studio-icon-button " + className} aria-label={label} title={label} {...props}>
    <Icon size={17} aria-hidden="true" /></button>;
}

function ConfirmDialog({ title, children, confirmLabel, danger, busy, onConfirm, onCancel }) {
  const cancel = useRef(null);
  const opener = useRef(document.activeElement);
  useEffect(() => {
    const returnTo = opener.current;
    cancel.current?.focus();
    return () => returnTo?.focus?.();
  }, []);
  return <div className="academy-studio-drawer-backdrop academy-studio-centered" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel(); }}>
    <section className="academy-studio-confirm" role="alertdialog" aria-modal="true" aria-labelledby="academy-studio-confirm-title"
      onKeyDown={(event) => { if (event.key === "Escape") onCancel(); }}>
      <h3 id="academy-studio-confirm-title">{title}</h3>
      <div className="academy-studio-confirm-body">{children}</div>
      <div className="academy-studio-confirm-actions">
        <button ref={cancel} type="button" className="btn btn-outline" disabled={busy} onClick={onCancel}>Cancel</button>
        <button type="button" className={"btn btn-primary" + (danger ? " academy-action-danger" : "")} disabled={busy} onClick={onConfirm}>
          {busy ? "Working…" : confirmLabel}</button>
      </div>
    </section>
  </div>;
}

function ChangeCard({ action, working, problem, home, onPrepare, onReview, onApprove, onDiscard, onRestore }) {
  const { icon: Icon, label } = actionKinds[action.kind];
  const { state } = action;
  const preparing = working === "prepare";
  const summary = actionSummary(action);
  return <article className="academy-studio-card" data-state={preparing ? "preparing" : state} aria-busy={Boolean(working)}>
    <span className="academy-studio-card-icon"><Icon size={18} aria-hidden="true" /></span>
    <div className="academy-studio-card-main">
      <div className="academy-studio-card-heading">
        <h4>{action.title}</h4>
        <span className="academy-studio-chip" data-state={preparing ? "preparing" : state}>
          {preparing ? "Preparing…" : state === "planned" ? "Not prepared" : stateLabels[state]}</span>
      </div>
      <p className="academy-studio-card-meta">{label}{action.target?.label ? " · " + action.target.label : ""}</p>
      {preparing ? <div className="academy-studio-skeleton" aria-hidden="true"><span /><span /></div> : summary && <p className="academy-studio-card-summary">{summary}</p>}
      {!preparing && state === "ready" && keepsProgress(action.kind) && <p className="academy-studio-card-note">
        <ShieldCheck size={15} aria-hidden="true" /> Existing student progress: Preserved</p>}
      {problem && <p role="alert" className="academy-studio-card-problem"><CircleAlert size={15} aria-hidden="true" /> <span>{problem}</span></p>}
      <div className="academy-studio-card-actions">
        {state === "planned" && !preparing && <button type="button" className="btn btn-outline" disabled={Boolean(working)} onClick={() => onPrepare(action)}>
          <RefreshCw size={16} aria-hidden="true" /> {problem ? "Retry" : "Prepare draft"}</button>}
        {state === "ready" && <>
          <button type="button" className="btn btn-primary" disabled={Boolean(working)} onClick={() => onApprove(action)}>
            {working === "apply" ? <LoaderCircle className="academy-studio-spin" size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />} Approve</button>
          <IconButton icon={Eye} label={"Preview " + action.title} disabled={Boolean(working)} onClick={() => onReview(action, false)} />
          {action.kind !== "move_lesson" && <IconButton icon={Pencil} label={"Edit " + action.title} disabled={Boolean(working)} onClick={() => onReview(action, true)} />}
          {action.needsDraft && <IconButton icon={RefreshCw} label={"Regenerate " + action.title} disabled={Boolean(working)} onClick={() => onPrepare(action, true)} />}
        </>}
        {["planned", "ready"].includes(state) && !preparing && <IconButton icon={Trash2} label={"Discard " + action.title}
          className="academy-studio-danger" disabled={Boolean(working)} onClick={() => onDiscard(action)} />}
        {["applied", "restored"].includes(state) && action.payload && <IconButton icon={Eye} label={"View " + action.title} onClick={() => onReview(action, false)} />}
        {state === "applied" && action.canRestore && <button type="button" className="btn btn-outline" disabled={Boolean(working)} onClick={() => onRestore(action)}>
          <RotateCcw size={16} aria-hidden="true" /> Restore previous</button>}
        {state === "applied" && action.kind === "create_course" && action.outcome?.courseId &&
          <Link className="btn btn-outline" to={home + "?course=" + action.outcome.courseId}>Open course</Link>}
        {state === "applied" && action.kind === "guided_lesson" && action.outcome?.lessonId && action.courseId &&
          <Link className="btn btn-outline" to={home + "?" + new URLSearchParams({ course: action.courseId, lesson: action.outcome.lessonId })}>Open the draft lesson</Link>}
      </div>
    </div>
  </article>;
}

export default function AcademyStudio({ role }) {
  const home = role === "admin" ? "/admin/training" : "/tutor/dashboard";
  const [params, setParams] = useSearchParams();
  const courseId = params.get("course") || "";
  const chatId = params.get("chat") || "";
  const contextKind = contextKinds.find((key) => params.has(key)) || "course";
  const contextId = contextKind === "course" ? courseId : params.get(contextKind);
  const [status, setStatus] = useState(null);
  const [images, setImages] = useState(null);
  const [courses, setCourses] = useState([]);
  const [scope, setScope] = useState(null);
  const [scopeError, setScopeError] = useState("");
  const [conversations, setConversations] = useState([]);
  const [thread, setThread] = useState(null);
  const [mode, setMode] = useState("auto");
  const [prompt, setPrompt] = useState(() => params.get("topic") ? "Create teaching materials for " + params.get("topic").slice(0, 180) : "");
  const [editing, setEditing] = useState(null);
  const [pending, setPending] = useState(null);
  const [working, setWorking] = useState({});
  const [problems, setProblems] = useState({});
  const [error, setError] = useState("");
  const [review, setReview] = useState(null);
  const [reviewError, setReviewError] = useState("");
  const [confirm, setConfirm] = useState(null);
  const [railOpen, setRailOpen] = useState(false);
  const [menu, setMenu] = useState("");
  const [renaming, setRenaming] = useState(null);
  const [advanced, setAdvanced] = useState(false);
  const controller = useRef(null);
  const sendKey = useRef(null);
  const composer = useRef(null);
  const end = useRef(null);
  const loaded = useRef("");

  const activeScope = scope?.id === courseId ? scope : null;
  const modules = activeScope?.modules ?? [];
  const assignments = activeScope?.assignments ?? [];
  const selectableCourses = courses.filter(({ status: state }) => state !== "archived");
  const contextValue = contextKind + ":" + (contextId || "");
  const contextKnown = contextKind === "course" ? !courseId || selectableCourses.some(({ id }) => id === courseId)
    : modules.some(({ id, lessons }) => id === contextId || lessons.some((lesson) => lesson.id === contextId)) ||
      assignments.some(({ id }) => id === contextId);
  const enabled = Boolean(status?.enabled);
  const sending = Boolean(pending);

  const refreshConversations = useCallback(() => academyRequest("/academy/studio/conversations")
    .then(({ conversations: items }) => setConversations(items)).catch(() => {}), []);

  useEffect(() => {
    let current = true;
    academyRequest("/academy/studio/status").then((data) => { if (current) setStatus(data); })
      .catch(() => { if (current) setStatus({ enabled: false }); });
    academyRequest("/academy/studio/assets").then((data) => { if (current) setImages(data.images); }).catch(() => {});
    academyRequest("/academy/courses").then(({ courses: items }) => { if (current) setCourses(items); })
      .catch((failure) => { if (current) setScopeError(portalErrorMessage(failure, "course list")); });
    void refreshConversations();
    return () => { current = false; controller.current?.abort(); };
  }, [refreshConversations]);

  useEffect(() => {
    if (!courseId) return;
    let current = true;
    const path = "/academy/courses/" + courseId;
    Promise.all([academyRequest(path + "/outline"), academyRequest(path + "/assignments")])
      .then(([outline, homework]) => { if (current) { setScope({ id: courseId, modules: outline.modules, assignments: homework.assignments }); setScopeError(""); } })
      .catch((failure) => { if (current) setScopeError(portalErrorMessage(failure, "course context")); });
    return () => { current = false; };
  }, [courseId]);

  // Opening a saved conversation restores its messages, change cards and course context.
  useEffect(() => {
    if (!chatId || loaded.current === chatId) return;
    let current = true;
    academyRequest("/academy/studio/conversations/" + chatId).then((data) => {
      if (!current) return;
      loaded.current = chatId;
      setThread(data);
    }).catch((failure) => {
      if (!current) return;
      setError(portalErrorMessage(failure, "conversation"));
      setParams((previous) => { const next = new URLSearchParams(previous); next.delete("chat"); return next; }, { replace: true });
    });
    return () => { current = false; };
  }, [chatId, setParams]);

  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [thread?.messages.length, pending]);

  useEffect(() => {
    const field = composer.current;
    if (!field) return;
    field.style.height = "auto";
    field.style.height = Math.min(field.scrollHeight, 220) + "px";
  }, [prompt]);

  useEffect(() => {
    if (!menu && !advanced) return;
    const close = (event) => {
      if (event.type === "keydown" && event.key !== "Escape") return;
      if (event.type === "mousedown" && event.target.closest?.("[data-studio-popover]")) return;
      setMenu(""); setAdvanced(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [menu, advanced]);

  function chooseContext(value) {
    const [kind, id] = value.split(":");
    const next = new URLSearchParams();
    const course = kind === "course" ? id : courseId;
    if (course) next.set("course", course);
    if (kind !== "course") next.set(kind, id);
    if (chatId) next.set("chat", chatId);
    setScopeError("");
    setParams(next);
  }

  function openConversation(item) {
    controller.current?.abort();
    const next = new URLSearchParams({ chat: item.id });
    if (item.courseId) next.set("course", item.courseId);
    if (item.courseId && contextKinds.includes(item.context?.kind)) next.set(item.context.kind, item.context.id);
    loaded.current = "";
    setThread(null); setError(""); setProblems({}); setEditing(null); setRailOpen(false); setMenu("");
    setParams(next);
  }

  function newConversation() {
    controller.current?.abort();
    const next = new URLSearchParams();
    if (courseId) next.set("course", courseId);
    if (contextKind !== "course" && contextId) next.set(contextKind, contextId);
    loaded.current = "";
    setThread(null); setError(""); setProblems({}); setEditing(null); setPrompt(""); setRailOpen(false);
    setParams(next);
    composer.current?.focus();
  }

  const replaceAction = useCallback((action) => setThread((current) => current && ({
    ...current, actions: current.actions.map((item) => item.id === action.id ? action : item),
  })), []);

  async function runAction(action, verb, body, label) {
    setWorking((current) => ({ ...current, [action.id]: verb }));
    setProblems((current) => ({ ...current, [action.id]: "" }));
    try {
      const saved = await academyRequest("/academy/studio/actions/" + action.id + (verb === "edit" ? "" : "/" + verb),
        { method: verb === "edit" ? "PUT" : "POST", body, signal: verb === "prepare" ? controller.current?.signal : undefined });
      replaceAction(saved.action);
      return saved.action;
    } catch (failure) {
      if (failure?.name !== "AbortError") {
        const message = portalErrorMessage(failure, label);
        setProblems((current) => ({ ...current, [action.id]: message }));
      }
      return null;
    } finally {
      setWorking((current) => { const next = { ...current }; delete next[action.id]; return next; });
    }
  }

  const prepare = (action, regenerate = false) => runAction(action, "prepare", { requestKey: crypto.randomUUID(), regenerate }, "draft");

  async function prepareAll(actions) {
    for (const action of actions) {
      if (controller.current?.signal.aborted) return;
      if (action.state === "planned") await prepare(action);
    }
  }

  async function send(text, editMessageId = null) {
    const request = text.trim();
    if (!request || sending || !enabled) return;
    const signature = JSON.stringify([request, mode, courseId, contextValue, editMessageId, thread?.conversation.id]);
    if (sendKey.current?.signature !== signature) sendKey.current = { signature, id: crypto.randomUUID() };
    controller.current = new AbortController();
    const { signal } = controller.current;
    setPending({ text: request, editMessageId }); setError(""); setPrompt(""); setEditing(null);
    const context = courseId ? { kind: contextKind, id: contextId } : undefined;
    try {
      let id = thread?.conversation.id;
      if (!id) {
        const created = await academyRequest("/academy/studio/conversations", { method: "POST", signal,
          body: { ...(courseId && { courseId }), ...(context && context.kind !== "course" && { context }) } });
        id = created.conversation.id;
        loaded.current = id;
        setThread(created);
        setParams((previous) => { const next = new URLSearchParams(previous); next.set("chat", id); next.delete("topic"); next.delete("preset"); return next; }, { replace: true });
      }
      const known = new Set(thread?.actions.map((action) => action.id));
      const data = await academyRequest("/academy/studio/conversations/" + id + "/messages", { method: "POST", signal,
        body: { prompt: request, mode, courseId: courseId || null, ...(context && { context }), requestKey: sendKey.current.id, ...(editMessageId && { editMessageId }) } });
      sendKey.current = null;
      setThread(data); setPending(null);
      void refreshConversations();
      await prepareAll(data.actions.filter((action) => !known.has(action.id)));
    } catch (failure) {
      setPending(null);
      if (failure?.name === "AbortError") { setPrompt(request); return; }
      setPrompt(request);
      if (editMessageId) setEditing(editMessageId);
      setError(portalErrorMessage(failure, "Studio request"));
    }
  }

  function stop() { controller.current?.abort(); setPending(null); }

  function submit(event) {
    event.preventDefault();
    void send(prompt, editing);
  }

  function regenerateReply(message) {
    const index = thread.messages.findIndex(({ id }) => id === message.id);
    const question = thread.messages.slice(0, index).reverse().find(({ role: author }) => author === "user");
    if (question) void send(question.content, question.id);
  }

  async function apply(actions) {
    setConfirm((current) => current && { ...current, busy: true });
    for (const action of actions) {
      const saved = await runAction(action, "apply", { confirm: true }, "change");
      if (!saved) break;
      if (saved.kind === "create_course" && saved.outcome?.courseId) {
        academyRequest("/academy/courses").then(({ courses: items }) => setCourses(items)).catch(() => {});
      }
    }
    setConfirm(null); setReview(null);
    if (courseId) {
      const path = "/academy/courses/" + courseId;
      Promise.all([academyRequest(path + "/outline"), academyRequest(path + "/assignments")])
        .then(([outline, homework]) => setScope({ id: courseId, modules: outline.modules, assignments: homework.assignments })).catch(() => {});
    }
  }

  function approve(action) {
    if (needsConfirmation(action)) setConfirm({ kind: "apply", actions: [action] });
    else void apply([action]);
  }

  async function saveReview(payload) {
    setReviewError("");
    const action = thread.actions.find(({ id }) => id === review.id);
    setWorking((current) => ({ ...current, [action.id]: "edit" }));
    try {
      const saved = await academyRequest("/academy/studio/actions/" + action.id, { method: "PUT", body: { payload } });
      replaceAction(saved.action);
      return saved.action;
    } catch (failure) {
      setReviewError(portalErrorMessage(failure, "draft"));
      return null;
    } finally {
      setWorking((current) => { const next = { ...current }; delete next[action.id]; return next; });
    }
  }

  async function renameConversation(event) {
    event.preventDefault();
    const title = renaming.title.trim();
    if (!title) return;
    try {
      const { conversation } = await academyRequest("/academy/studio/conversations/" + renaming.id, { method: "PATCH", body: { title } });
      setConversations((items) => items.map((item) => item.id === conversation.id ? conversation : item));
      setThread((current) => current?.conversation.id === conversation.id ? { ...current, conversation } : current);
      setRenaming(null);
    } catch (failure) { setError(portalErrorMessage(failure, "conversation name")); }
  }

  async function deleteConversation(item) {
    setConfirm((current) => ({ ...current, busy: true }));
    try {
      await academyRequest("/academy/studio/conversations/" + item.id, { method: "DELETE", body: {} });
      setConversations((items) => items.filter(({ id }) => id !== item.id));
      if (thread?.conversation.id === item.id) newConversation();
    } catch (failure) { setError(portalErrorMessage(failure, "conversation")); }
    setConfirm(null);
  }

  const messages = thread?.messages ?? [];
  const actions = thread?.actions ?? [];
  const messageIds = new Set(messages.map(({ id }) => id));
  const earlier = actions.filter(({ messageId }) => !messageIds.has(messageId));
  const lastAssistant = messages.findLast?.(({ role: author }) => author === "assistant");
  const reviewed = review && actions.find(({ id }) => id === review.id);
  const cardProps = (action) => ({
    action, home, working: working[action.id], problem: problems[action.id],
    onPrepare: prepare, onApprove: approve,
    onReview: (item, edit) => { setReviewError(""); setReview({ id: item.id, editing: edit }); },
    onDiscard: (item) => setConfirm({ kind: "discard", actions: [item] }),
    onRestore: (item) => setConfirm({ kind: "restore", actions: [item] }),
  });

  return <div className="academy-page academy-studio-chat" data-rail={railOpen ? "open" : "closed"}>
    <aside className="academy-studio-rail" aria-label="Conversations">
      <div className="academy-studio-rail-top">
        <button type="button" className="btn btn-primary academy-studio-new" onClick={newConversation}>
          <MessageSquarePlus size={17} aria-hidden="true" /> New conversation</button>
        <IconButton icon={PanelLeftClose} label="Hide conversations" className="academy-studio-rail-close" onClick={() => setRailOpen(false)} />
      </div>
      {conversations.length === 0 ? <p className="academy-studio-muted academy-studio-rail-empty">Your conversations are private to you and appear here.</p>
        : <ul className="academy-studio-conversations">{conversations.map((item) => <li key={item.id} data-active={item.id === thread?.conversation.id}>
          {renaming?.id === item.id ? <form onSubmit={renameConversation} className="academy-studio-rename">
            <input className="form-input" aria-label="Conversation name" autoFocus maxLength={80} value={renaming.title}
              onChange={(event) => setRenaming({ ...renaming, title: event.target.value })}
              onKeyDown={(event) => { if (event.key === "Escape") setRenaming(null); }} />
            <IconButton icon={Check} label="Save name" onClick={renameConversation} />
            <IconButton icon={X} label="Cancel rename" onClick={() => setRenaming(null)} />
          </form> : <>
            <button type="button" className="academy-studio-conversation" aria-current={item.id === thread?.conversation.id ? "true" : undefined}
              onClick={() => openConversation(item)}><span>{item.title}</span>
              <time dateTime={item.updatedAt}>{new Date(item.updatedAt).toLocaleDateString("en-CA", { month: "short", day: "numeric" })}</time></button>
            <span className="academy-studio-menu-anchor" data-studio-popover>
              <IconButton icon={Ellipsis} label={"More actions for " + item.title} aria-haspopup="menu" aria-expanded={menu === item.id}
                onClick={() => setMenu(menu === item.id ? "" : item.id)} />
              {menu === item.id && <span className="academy-studio-menu" role="menu">
                <button type="button" role="menuitem" onClick={() => { setMenu(""); setRenaming({ id: item.id, title: item.title }); }}>
                  <Pencil size={15} aria-hidden="true" /> Rename</button>
                <button type="button" role="menuitem" className="academy-studio-danger" onClick={() => { setMenu(""); setConfirm({ kind: "delete", item }); }}>
                  <Trash2 size={15} aria-hidden="true" /> Delete</button>
              </span>}
            </span>
          </>}
        </li>)}</ul>}
    </aside>
    {railOpen && <button type="button" className="academy-studio-scrim" aria-label="Close conversations" onClick={() => setRailOpen(false)} />}

    <section className="academy-studio-main" aria-label="AI Course Studio">
      <header className="academy-studio-bar">
        <IconButton icon={railOpen ? PanelLeftClose : PanelLeftOpen} label="Conversations" className="academy-studio-rail-toggle"
          aria-expanded={railOpen} onClick={() => setRailOpen(!railOpen)} />
        <Link to={home + (courseId ? "?course=" + courseId : "")} className="academy-studio-back">
          <ArrowLeft size={16} aria-hidden="true" /> {courseId ? "Back to course" : "Courses"}</Link>
        <h2><Sparkles size={18} aria-hidden="true" /> {thread?.conversation.title && thread.conversation.title !== "New conversation" ? thread.conversation.title : "AI Course Studio"}</h2>
      </header>

      <div className="academy-studio-thread" role="log" aria-live="polite" aria-label="Conversation">
        {status && !enabled && <p className="academy-studio-banner" role="status">
          Claude is unavailable — you can still manage courses manually. <Link to={home}>Open courses</Link></p>}
        {!messages.length && !pending && <div className="academy-studio-empty">
          <span className="academy-studio-mark"><Sparkles aria-hidden="true" /></span>
          <h3>What would you like to create or change?</h3>
          <p>Describe it in your own words. Studio prepares drafts for you to preview, and nothing is published until you approve it.</p>
          <div className="academy-studio-examples">{studioExamples.map((example) => <button type="button" key={example}
            onClick={() => { setPrompt(example); composer.current?.focus(); }}>{example}</button>)}</div>
        </div>}
        {earlier.length > 0 && <details className="academy-disclosure academy-studio-earlier">
          <summary><History size={16} aria-hidden="true" /> Earlier changes in this conversation</summary>
          <div className="academy-studio-cards">{earlier.map((action) => <ChangeCard key={action.id} {...cardProps(action)} />)}</div>
        </details>}
        {messages.map((message) => {
          if (pending?.editMessageId && messages.findIndex(({ id }) => id === pending.editMessageId) <= messages.indexOf(message)) return null;
          const cards = actions.filter(({ messageId }) => messageId === message.id);
          const ready = cards.filter(({ state }) => state === "ready");
          return <Fragment key={message.id}>
            <div className="academy-studio-message" data-role={message.role}>
              <div className="academy-studio-bubble">
                <p>{message.content}</p>
                {message.question && <p className="academy-studio-question"><MessageCircleQuestionMark size={17} aria-hidden="true" /> <span>{message.question}</span></p>}
              </div>
              <div className="academy-studio-message-tools">
                {message.role === "user" && <IconButton icon={Pencil} label="Edit this request" disabled={sending}
                  onClick={() => { setEditing(message.id); setPrompt(message.content); composer.current?.focus(); }} />}
                {message.role === "assistant" && message.id === lastAssistant?.id && <IconButton icon={RefreshCw} label="Regenerate this reply"
                  disabled={sending || !enabled} onClick={() => regenerateReply(message)} />}
              </div>
            </div>
            {cards.length > 0 && <div className="academy-studio-cards">
              {cards.map((action) => <ChangeCard key={action.id} {...cardProps(action)} />)}
              {ready.length > 1 && <div className="academy-studio-group-actions">
                <button type="button" className="btn btn-primary" disabled={ready.some(({ id }) => working[id])}
                  onClick={() => setConfirm({ kind: "apply", actions: ready })}><Check size={16} aria-hidden="true" /> Approve all {ready.length}</button>
              </div>}
            </div>}
          </Fragment>;
        })}
        {pending && <>
          <div className="academy-studio-message" data-role="user"><div className="academy-studio-bubble"><p>{pending.text}</p></div></div>
          <div className="academy-studio-message" data-role="assistant"><div className="academy-studio-bubble academy-studio-thinking" role="status">
            <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" /> Reading your request…</div></div>
        </>}
        {error && <p role="alert" className="academy-studio-problem">{error}</p>}
        <div ref={end} />
      </div>

      <form className="academy-studio-composer" onSubmit={submit} aria-label="Ask Academy Studio">
        {editing && <p className="academy-studio-editing"><Pencil size={15} aria-hidden="true" /> Editing an earlier request. Later replies and unapproved drafts will be replaced.
          <button type="button" onClick={() => { setEditing(null); setPrompt(""); }}>Cancel</button></p>}
        <textarea ref={composer} rows={1} maxLength={2400} value={prompt} aria-label="Message Studio" disabled={!enabled && Boolean(status)}
          placeholder={courseId ? "Ask Studio to create, improve or organize something…" : "Describe the course or lesson you want to create…"}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); void send(prompt, editing); } }} />
        <div className="academy-studio-controls">
          <label className="academy-studio-select"><BookOpen size={15} aria-hidden="true" /><span className="sr-only">Context</span>
            <select value={contextValue} onChange={(event) => chooseContext(event.target.value)} disabled={sending}>
              <option value="course:">New course</option>
              {selectableCourses.length > 0 && <optgroup label="Courses">
                {selectableCourses.map(({ id, title }) => <option key={id} value={"course:" + id}>{title}</option>)}</optgroup>}
              {courseId && modules.length > 0 && <optgroup label="Modules and lessons">
                {modules.map(({ id, title, lessons }) => <Fragment key={id}>
                  <option value={"module:" + id}>Module · {title}</option>
                  {lessons.map((lesson) => <option key={lesson.id} value={"lesson:" + lesson.id}>Lesson · {lesson.title}</option>)}
                </Fragment>)}</optgroup>}
              {courseId && assignments.length > 0 && <optgroup label="Assignments and quizzes">
                {assignments.map(({ id, title, hasQuiz }) => <option key={id} value={(hasQuiz ? "quiz:" : "assignment:") + id}>
                  {hasQuiz ? "Quiz" : "Assignment"} · {title}</option>)}</optgroup>}
              {!contextKnown && <option value={contextValue} disabled>{scopeError ? "Selected context unavailable" : "Loading context…"}</option>}
            </select></label>
          <label className="academy-studio-select"><Sparkles size={15} aria-hidden="true" /><span className="sr-only">Mode</span>
            <select value={mode} onChange={(event) => setMode(event.target.value)} disabled={sending}>
              {studioModes.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
          <span className="academy-studio-controls-end">
            <IconButton icon={Paperclip} label="Attachments are coming soon" disabled />
            <span className="academy-studio-menu-anchor" data-studio-popover>
              <IconButton icon={SlidersHorizontal} label="Advanced settings" aria-haspopup="dialog" aria-expanded={advanced} onClick={() => setAdvanced(!advanced)} />
              {advanced && <span className="academy-studio-popover" role="dialog" aria-label="Advanced settings">
                <strong>Visuals</strong>
                <span>{images?.note || "Studio creates structured visuals such as diagrams, step cards and icon grids."}</span>
                <strong>Model</strong>
                <span>{status?.model ? "Drafts use " + status.model + " within the Academy budget." : "No model is configured."}</span>
                {role === "admin" && <Link to="/admin/training/ai-settings">Open AI settings and budgets</Link>}
              </span>}
            </span>
            {sending ? <button type="button" className="academy-studio-send" data-stop aria-label="Stop generating" title="Stop" onClick={stop}>
              <Square size={15} aria-hidden="true" /></button>
              : <button type="submit" className="academy-studio-send" aria-label={editing ? "Send edited request" : "Send"} title="Send"
                disabled={!enabled || !prompt.trim() || !contextKnown}><ArrowUp size={18} aria-hidden="true" /></button>}
          </span>
        </div>
        {scopeError && <p role="alert" className="academy-studio-problem">{scopeError}</p>}
      </form>
    </section>

    {reviewed && <AcademyStudioReview key={reviewed.id + reviewed.state} action={reviewed} startEditing={review.editing}
      busy={Boolean(working[reviewed.id])} error={reviewError || problems[reviewed.id]}
      onClose={() => setReview(null)} onSave={saveReview} onApprove={() => approve(reviewed)} />}
    {confirm?.kind === "apply" && <ConfirmDialog title={confirm.actions.length > 1 ? "Approve " + confirm.actions.length + " changes?" : "Approve this change?"}
      confirmLabel={confirm.actions.length > 1 ? "Approve all" : "Approve"} busy={confirm.busy} onCancel={() => setConfirm(null)} onConfirm={() => apply(confirm.actions)}>
      {confirm.actions.length > 1 ? <ul>{confirm.actions.map((action) => <li key={action.id}><strong>{action.title}</strong><br />{confirmationText(action)}</li>)}</ul>
        : <p>{confirmationText(confirm.actions[0])}</p>}
    </ConfirmDialog>}
    {confirm?.kind === "discard" && <ConfirmDialog title="Discard this draft?" confirmLabel="Discard" danger busy={confirm.busy} onCancel={() => setConfirm(null)}
      onConfirm={async () => { setConfirm({ ...confirm, busy: true }); await runAction(confirm.actions[0], "discard", {}, "draft"); setConfirm(null); }}>
      <p>“{confirm.actions[0].title}” will be removed from this conversation. The course is not changed.</p></ConfirmDialog>}
    {confirm?.kind === "restore" && <ConfirmDialog title="Restore the previous version?" confirmLabel="Restore" busy={confirm.busy} onCancel={() => setConfirm(null)}
      onConfirm={async () => { setConfirm({ ...confirm, busy: true }); await runAction(confirm.actions[0], "restore", { confirm: true }, "restore"); setConfirm(null); }}>
      <p>This undoes “{confirm.actions[0].title}” and brings back what was there before. Student attempts and progress are kept.</p></ConfirmDialog>}
    {confirm?.kind === "delete" && <ConfirmDialog title="Delete this conversation?" confirmLabel="Delete" danger busy={confirm.busy} onCancel={() => setConfirm(null)}
      onConfirm={() => deleteConversation(confirm.item)}>
      <p>“{confirm.item.title}” and its unapproved drafts will be removed. Changes you already approved stay in the course.</p></ConfirmDialog>}
  </div>;
}

export function AcademyAiSettings() {
  const [data, setData] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  function reload() { return academyRequest("/academy/studio/settings").then(setData); }
  useEffect(() => { reload().catch((failure) => setError(portalErrorMessage(failure, "AI settings"))); }, []);
  async function save(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setBusy(true); setError(""); setNotice("");
    try {
      await academyRequest("/academy/studio/settings", { method: "PUT", body: {
        enabled: values.has("enabled"), model: values.get("model"),
        dailyCents: Math.round(Number(values.get("daily")) * 100), monthlyCents: Math.round(Number(values.get("monthly")) * 100),
        hourlyLimit: Number(values.get("hourly")),
      } });
      await reload(); setNotice("AI settings saved.");
    } catch (failure) { setError(portalErrorMessage(failure, "AI settings")); }
    finally { setBusy(false); }
  }
  async function check() {
    setBusy(true); setError(""); setNotice("");
    try {
      const result = await academyRequest("/academy/studio/settings/check", { method: "POST", body: {} });
      if (result.connected && result.organization) {
        setNotice("Claude is connected to " + result.organization + ".");
      } else {
        setNotice(result.connected ? "The model is reachable. The provider did not report an organization." : "Claude is not connected.");
      }
    } catch (failure) { setError(portalErrorMessage(failure, "Claude connection")); }
    finally { setBusy(false); }
  }
  return <div className="page-shell academy-page stack">
    <h2 className="academy-title">AI settings</h2>
    {!data && !error && <p role="status">Loading settings…</p>}
    {data && <>
      <form className="card card-pad-lg stack" onSubmit={save}>
        <p>{data.configured ? "API key configured" : "Claude is not configured"}</p>
        <label><input type="checkbox" name="enabled" defaultChecked={data.settings.enabled} /> Enable Claude drafting</label>
        <label className="form-field"><span className="form-label">Model</span><select className="form-input" name="model" defaultValue={data.settings.model || data.models[0].id}>
          {data.models.map((model) => <option key={model.id} value={model.id}>{model.label}</option>)}</select></label>
        <div className="form-grid-2">{[["daily","Daily budget",data.settings.dailyCents],["monthly","Monthly budget",data.settings.monthlyCents]].map(([name,label,cents]) =>
          <label className="form-field" key={name}><span className="form-label">{label} (USD)</span>
            <input type="number" className="form-input" name={name} defaultValue={cents / 100} min=".01" step=".01" required /></label>)}</div>
        <label className="form-field"><span className="form-label">Drafts per staff member per hour</span>
          <input type="number" name="hourly" className="form-input" min="1" max="60" step="1"
            defaultValue={data.settings.hourlyLimit || 8} required /></label>
        <div className="flex flex-wrap gap-2"><button className="btn btn-primary" type="submit" disabled={busy}>Save settings</button>
          <button className="btn btn-outline" type="button" disabled={busy} onClick={check}>Check connection</button></div>
      </form>
      <section className="card card-pad-lg stack"><h3>Usage this month</h3>
        <dl><dt>Requests today</dt><dd>{data.usage.requestsToday}</dd><dt>Requests this month</dt><dd>{data.usage.requestsMonth}</dd>
          <dt>Input / output tokens</dt><dd>{data.usage.inputTokens} / {data.usage.outputTokens}</dd>
          <dt>Estimated cost</dt><dd>{usd(data.usage.monthlyNanos / 10000000)}</dd>
          <dt>Monthly internal budget remaining</dt><dd>{usd(Math.max(0, data.settings.monthlyCents - data.usage.monthlyNanos / 10000000))}</dd></dl>
        {data.usage.monthlyNanos >= .8 * data.settings.monthlyCents * 10000000 && <p role="status">The monthly budget is nearly used.</p>}
        <details><summary>Use by staff account</summary><ul>{data.usage.byStaff.map((user) =>
          <li className="break-words" key={user.userId}>{user.userId} · {user.requests} requests · {usd(user.nanos / 10000000)}</li>)}</ul></details>
      </section>
    </>}
    {error && <p role="alert" className="text-error">{error}</p>}{notice && <p role="status">{notice}</p>}
  </div>;
}
