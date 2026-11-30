const concepts = [
  {
    number: "01",
    title: "Static",
    description: "Pre-rendered pages",
    color: "from-orange-400 to-amber-300",
    icon: "◈",
  },
  {
    number: "02",
    title: "Dynamic",
    description: "Request-time rendering",
    color: "from-blue-400 to-cyan-300",
    icon: "✳",
  },
  {
    number: "03",
    title: "Hybrid",
    description: "Combining rendering strategies",
    color: "from-violet-400 to-fuchsia-300",
    icon: "◉",
  },
  {
    number: "04",
    title: "ISR",
    description: "Incremental static regeneration",
    color: "from-emerald-400 to-teal-300",
    icon: "↻",
  },
  {
    number: "05",
    title: "RSC",
    description: "React Server Components",
    color: "from-pink-400 to-rose-300",
    icon: "⌘",
  },
];

export default function Home() {
  return (
    <main className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[#09090b] px-6 py-12 shadow-2xl sm:px-10 sm:py-16">
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[120px]" />

      <section className="mx-auto max-w-4xl py-8 text-center sm:py-14">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-violet-300">
            Understanding the Framework
          </span>
        </div>

        <h1 className="text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-7xl">
          The Art of
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Next.js Rendering.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
          Explore how Next.js transforms your application into HTML, delivers
          content to the browser, and orchestrates the rendering process.
          Understand the architecture behind modern web applications.
        </p>
      </section>

      <div className="my-12 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
          Built for Exploration
        </span>
        <span className="font-mono text-[10px] text-zinc-600">
          NEXT.JS × REACT
        </span>
      </footer>
    </main>
  );
}
