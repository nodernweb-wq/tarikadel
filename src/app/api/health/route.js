// TEMPORARY diagnostics: open /api/health once, then DELETE this file. Shows no secrets, only which step fails.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const e = process.env, out = {};
  out.node = process.version;
  const key = (e.FIREBASE_PRIVATE_KEY || "").replace(/^"|"$/g, "").replace(/\\n/g, "\n");
  out.keyLooksRight = key.startsWith("-----BEGIN PRIVATE KEY-----") && key.trim().endsWith("-----END PRIVATE KEY-----") && key.includes("\n");
  const step = async (name, fn) => { try { out[name] = (await fn()) ?? "ok"; } catch (x) { out[name] = "FAIL: " + String(x?.message || x).slice(0, 300); } };
  await step("import_firebase_admin", async () => { await import("firebase-admin/app"); });
  await step("import_firestore", () => import("firebase-admin/firestore").then(() => "ok"));
  await step("import_aws", () => import("@aws-sdk/client-s3").then(() => "ok"));
  await step("import_presigner", () => import("@aws-sdk/s3-request-presigner").then(() => "ok"));
  await step("lib_r2", () => import("@/lib/r2").then(() => "ok"));
  await step("lib_admin_guard", () => import("@/lib/admin-guard").then(() => "ok"));
  await step("lib_content", () => import("@/lib/content").then(() => "ok"));
  await step("getContentFresh", async () => { const { getContentFresh } = await import("@/lib/content"); const r = await getContentFresh(); return "ok (" + r.source + ")"; });
  return Response.json(out, { headers: { "Cache-Control": "no-store" } });
}