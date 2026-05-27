export default function Loading() {
  return (
    <main className="min-h-screen bg-black p-6">
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(6)].map((_, index) => (
          <article
            key={index}
            className="h-56 animate-pulse rounded-[28px] border border-white/10 bg-[#0F1117]"
          />
        ))}
      </section>
    </main>
  );
}