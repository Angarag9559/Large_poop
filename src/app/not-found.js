import Link from "next/link";

export const metadata = {
  title: "Page Not Found — EduWatch",
};

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center py-24 text-center">
      <span className="text-6xl mb-4">🔍</span>
      <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
      <p className="text-muted mb-6">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
      >
        ← Go Home
      </Link>
    </section>
  );
}
