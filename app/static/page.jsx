import { getCatFacts } from "@/api/apis";
import Button from "@/components/Button";

export default async function StaticPage() {
  const catFacts = await getCatFacts();

  return (
    <main className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#09090b] p-6 shadow-2xl shadow-black/20 sm:p-10">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-violet-500/10 blur-[100px]" />

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/5 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300">
                Rendering Mode / 01
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Static{" "}
              <span className="bg-gradient-to-r from-orange-300 to-amber-500 bg-clip-text text-transparent">
                Rendering.
              </span>
            </h1>

            <p className="mt-3 text-sm text-zinc-500">
              Prerendered as static content.
            </p>
          </div>

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-400/20 bg-orange-400/5 text-3xl shadow-lg shadow-orange-500/5">
            🐈
          </div>
        </div>

        {/* Main content */}
        <section className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Random Cat Fact
              </p>
              <h2 className="mt-1 text-lg font-semibold text-white">
                Today's feline discovery
              </h2>
            </div>

            <span className="rounded-xl bg-orange-400/10 px-3 py-2 text-xl">
              ✨
            </span>
          </div>

          <div className="rounded-2xl border border-orange-400/10 bg-gradient-to-br from-orange-400/[0.07] to-transparent p-5 sm:p-7">
            <span className="mb-4 block text-4xl text-orange-300/60">“</span>

            <p className="text-lg leading-8 text-zinc-200 sm:text-xl">
              {catFacts.fact}
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="h-px w-8 bg-orange-400/40" />
              <span className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                Cat Facts API
              </span>
            </div>
          </div>

          {/* Action */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-zinc-600">
              Curious about another feline fact?
            </p>

            <Button>
              <span className="flex items-center gap-2">
                Discover More
                <span className="transition-transform group-hover:rotate-45">
                  ↗
                </span>
              </span>
            </Button>
          </div>
        </section>

        {/* Bottom metadata */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-1">
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-600">
            Static Generation
          </span>
          <span className="font-mono text-[10px] text-zinc-600">
            NEXT.JS / SERVER COMPONENT
          </span>
        </div>
      </div>
    </main>
  );
}
