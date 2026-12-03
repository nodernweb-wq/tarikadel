"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { fbAuth, fbReady } from "@/lib/firebase-client";
import { api } from "@/lib/media-client";
import { SCHEMA } from "@/lib/schema";
import { Field, Fields } from "./Fields";
import StoragePanel from "./StoragePanel";

const inp = "w-full rounded-xl border border-line bg-[#0d0b0a] px-3.5 py-3 text-[15px] text-ink outline-none transition focus:border-gold/60";

function setIn(obj, path, val) {
  if (!path.length) return val;
  const [k, ...rest] = path;
  const copy = Array.isArray(obj) ? [...obj] : { ...(obj || {}) };
  copy[k] = setIn(obj?.[k], rest, val);
  return copy;
}

export default function AdminApp() {
  const auth = useMemo(() => (fbReady ? fbAuth() : null), []);
  const [user, setUser] = useState(undefined);
  const [boot, setBoot] = useState({ status: "idle", error: "" });
  const [content, setContent] = useState(null);
  const [meta, setMeta] = useState({ r2: false, limits: { videoMB: 100, imageMB: 3, quotaGB: 5 }, source: "defaults" });
  const [tab, setTab] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState(null);

  const token = useCallback(() => auth.currentUser.getIdToken(), [auth]);

  useEffect(() => (auth ? onAuthStateChanged(auth, (u) => setUser(u || null)) : undefined), [auth]);

  useEffect(() => {
    if (!user) { setContent(null); setBoot({ status: "idle", error: "" }); return; }
    setBoot({ status: "loading", error: "" });
    api(token, "/api/admin/content")
      .then((d) => { setContent(d.content); setMeta({ r2: d.r2, limits: d.limits, source: d.source }); setBoot({ status: "ready", error: "" }); })
      .catch((e) => setBoot({ status: "error", error: e.message }));
  }, [user, token]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const ctx = useMemo(() => ({ token, set: (path, v) => { setContent((c) => setIn(c, path, v)); setDirty(true); setNote(null); }, r2: meta.r2, limits: meta.limits }), [token, meta]);

  async function save() {
    setSaving(true); setNote(null);
    try {
      const r = await api(token, "/api/admin/content", { method: "PUT", body: JSON.stringify({ content }) });
      setDirty(false); setMeta((m) => ({ ...m, source: "firestore" }));
      setNote({ ok: true, text: `تم الحفظ ✓ الموقع بيتحدث خلال ثواني${r.deleted ? ` · اتمسح ${r.deleted} ملف غير مستخدم من R2` : ""}` });
    } catch (e) { setNote({ ok: false, text: e.message }); }
    setSaving(false);
  }

  if (!fbReady) return <Shell><Box title="Firebase غير مُعد">ضيف متغيرات <b dir="ltr">NEXT_PUBLIC_FIREBASE_*</b> في Environment Variables (راجع README) وأعد النشر.</Box></Shell>;
  if (user === undefined) return <Shell><p className="text-center text-muted">جاري التحميل...</p></Shell>;
  if (!user) return <Shell><Login auth={auth} /></Shell>;
  if (boot.status === "error") return <Shell><Box title="تعذر فتح لوحة التحكم">{boot.error}<button type="button" onClick={() => signOut(auth)} className="mt-4 block rounded-xl border border-line px-4 py-2 text-[13px] font-bold">تسجيل خروج</button></Box></Shell>;
  if (boot.status !== "ready" || !content) return <Shell><p className="text-center text-muted">جاري تحميل المحتوى...</p></Shell>;

  const tabs = [...SCHEMA.map((f) => f.l), "التخزين (Cloudflare)"];
  const f = SCHEMA[tab];

  return (
    <div className="min-h-svh pb-24">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-head/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-3 px-4">
          <div className="min-w-0"><p className="text-[16px] font-extrabold text-gold">لوحة التحكم</p><p className="truncate text-[11px] text-muted" dir="ltr">{user.email}</p></div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" rel="noopener" className="hidden rounded-lg border border-line px-3 py-2 text-[12.5px] font-bold text-muted hover:text-gold sm:block">عرض الموقع</a>
            <button type="button" onClick={() => (!dirty || confirm("فيه تعديلات لم تُحفظ. خروج؟")) && signOut(auth)} className="rounded-lg border border-line px-3 py-2 text-[12.5px] font-bold text-muted hover:text-pink">خروج</button>
            <button type="button" onClick={save} disabled={!dirty || saving} className="btn btn-gold !h-10 !rounded-xl !px-5 !text-[14px] disabled:opacity-40 disabled:shadow-none">{saving ? "جاري الحفظ..." : dirty ? "حفظ التعديلات" : "محفوظ"}</button>
          </div>
        </div>
        <nav aria-label="الأقسام" className="no-scrollbar mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 pb-3">
          {tabs.map((t, i) => <button key={t} type="button" onClick={() => setTab(i)} className={`h-9 shrink-0 rounded-full border px-4 text-[12.5px] font-bold transition ${tab === i ? "border-gold-d bg-gold-d text-[#2a2008]" : "border-line bg-card text-ink hover:border-gold/40"}`}>{t}</button>)}
        </nav>
      </header>

      <main className="mx-auto mt-5 max-w-3xl px-4">
        {note && <p role="status" className={`mb-4 rounded-xl border p-3 text-[13px] ${note.ok ? "border-wa/40 bg-wa/10 text-wa" : "border-pink/40 bg-pink/10 text-pink"}`}>{note.text}</p>}
        {meta.source === "defaults" && <p className="mb-4 rounded-xl border border-gold/30 bg-gold/10 p-3 text-[12.5px] text-gold">المحتوى الحالي هو الافتراضي من الكود. أول مرة تحفظ، هيتخزن في Firebase ويبقى هو المصدر.</p>}
        <h1 className="mb-4 text-[20px] font-extrabold">{tabs[tab]}</h1>
        {tab === SCHEMA.length
          ? <StoragePanel token={token} r2={meta.r2} />
          : f.t === "group" ? <Fields fields={f.fields} value={content[f.k]} path={[f.k]} ctx={ctx} /> : <Field f={{ ...f, l: f.l }} value={content[f.k]} path={[f.k]} ctx={ctx} />}
      </main>
    </div>
  );
}

function Shell({ children }) { return <main className="grid min-h-svh place-items-center px-4"><div className="w-full max-w-sm">{children}</div></main>; }
function Box({ title, children }) { return <div className="rounded-3xl border border-line bg-surface p-6 text-[14px] leading-relaxed"><h1 className="mb-2 text-[18px] font-extrabold text-gold">{title}</h1>{children}</div>; }

function Login({ auth }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr("");
    try { await signInWithEmailAndPassword(auth, email.trim(), pass); }
    catch (x) { setErr(/too-many/.test(x.code) ? "محاولات كتير، حاول بعد شوية" : "الإيميل أو الباسورد غير صحيح"); }
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="rounded-3xl border border-line bg-surface p-6">
      <h1 className="text-[22px] font-extrabold text-gold">لوحة التحكم</h1>
      <p className="mt-1 text-[13px] text-muted">سجّل دخول بحساب الأدمن</p>
      <label className="mt-5 block"><span className="mb-1.5 block text-[12px] font-bold text-muted">الإيميل</span><input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" className={inp} /></label>
      <label className="mt-4 block"><span className="mb-1.5 block text-[12px] font-bold text-muted">الباسورد</span><input type="password" required autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} dir="ltr" className={inp} /></label>
      {err && <p role="alert" className="mt-3 text-[13px] text-pink">{err}</p>}
      <button type="submit" disabled={busy} className="btn btn-gold mt-5 w-full disabled:opacity-60">{busy ? "جاري الدخول..." : "دخول"}</button>
    </form>
  );
}
