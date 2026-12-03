// TEMPORARY diagnostics: open /api/health once, then DELETE this file. Shows no secrets, only which step fails.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const e = process.env, out = {};
  out.env = Object.fromEntries(["FIREBASE_PROJECT_ID", "FIREBASE_CLIENT_EMAIL", "FIREBASE_PRIVATE_KEY", "ADMIN_EMAILS", "CONTENT_DOC", "R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET", "R2_PUBLIC_URL", "R2_PREFIX"].map((k) => [k, !!e[k]]));
  const key = (e.FIREBASE_PRIVATE_KEY || "").replace(/^"|"$/g, "").replace(/\\n/g, "\n");
  out.keyLooksRight = key.startsWith("-----BEGIN PRIVATE KEY-----") && key.trim().endsWith("-----END PRIVATE KEY-----") && key.includes("\n");
  out.node = process.version;
  const step = async (name, fn) => { try { out[name] = (await fn()) ?? "ok"; } catch (x) { out[name] = "FAIL: " + String(x?.message || x).slice(0, 300); } };
  await step("import_firebase_admin", async () => { await import("firebase-admin/app"); });
  await step("import_firestore", () => import("firebase-admin/firestore").then(() => "ok"));
  await step("import_aws", () => import("@aws-sdk/client-s3").then(() => "ok"));
  await step("firebase_init", async () => {
    const { getApps, initializeApp, cert } = await import("firebase-admin/app");
    if (!getApps()[0]) initializeApp({ credential: cert({ projectId: e.FIREBASE_PROJECT_ID, clientEmail: e.FIREBASE_CLIENT_EMAIL, privateKey: key }) });
  });
  await step("firestore_read", async () => {
    const { getFirestore } = await import("firebase-admin/firestore");
    const s = await getFirestore().collection("site").doc(e.CONTENT_DOC || "content").get();
    return s.exists ? "ok (doc exists)" : "ok (no doc yet)";
  });
  return Response.json(out, { headers: { "Cache-Control": "no-store" } });
}