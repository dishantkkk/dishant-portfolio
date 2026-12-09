import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap grid min-h-[80svh] place-items-center pt-24 text-center">
      <div>
        <p className="font-mono text-sm text-signal">GET /this-page 404 0ms</p>
        <h1 className="grad mt-4 text-6xl font-extrabold sm:text-8xl">404</h1>
        <p className="mt-4 text-muted">That route isn’t registered. Let’s get you back.</p>
        <Link href="/" className="btn btn-p mt-8">Back home</Link>
      </div>
    </div>
  );
}
