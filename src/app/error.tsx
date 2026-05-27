"use client";

export default function Error({
  error,
}: {
  error: Error;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black text-white">
      <section className="rounded-3xl border border-red-500/20 bg-zinc-900 p-8">
        <h1 className="text-2xl font-bold">
          Something went wrong
        </h1>

        <p className="mt-2 text-zinc-400">
          {error.message}
        </p>
      </section>
    </main>
  );
}