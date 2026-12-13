import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FFF7F5] px-4 text-center">
      <p className="text-7xl font-bold text-primary">404</p>

      <h1 className="mt-4 font-heading text-3xl">Page not found</h1>

      <p className="mt-3 max-w-md text-muted-foreground">
        The page you are looking for does not exist or has been moved.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-lg bg-primary px-6 py-3 font-medium text-white transition hover:opacity-90"
      >
        Back to Home
      </Link>
    </section>
  );
}
