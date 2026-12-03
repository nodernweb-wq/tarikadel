import Link from "next/link";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-5 text-center">
      <div><p className="text-6xl font-extrabold text-green">404</p><h1 className="mt-2 text-2xl font-bold">This page doesn't exist</h1><Link href="/" className="btn btn-green mt-6">Back home</Link></div>
    </main>
  );
}
