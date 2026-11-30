import Link from "next/link";

const navLinks = [
  { name: "Static", href: "/static", number: "01", icon: "◈" },
  { name: "Dynamic", href: "/dynamic", number: "02", icon: "✳" },
  { name: "Hybrid", href: "/hybrid", number: "03", icon: "◉" },
  { name: "ISR", href: "/isr/posts", number: "04", icon: "↻" },
  { name: "RSC", href: "/rsc", number: "05", icon: "⌘" },
];

export default function Header() {
  return (
    <header className="relative mb-12 overflow-hidden rounded-[2rem] border border-white/10 bg-[#09090b] p-5 shadow-2xl shadow-black/30 sm:p-8">
      {/* Ambient background */}
      <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-600/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="relative z-10">
        {/* Brand section */}
        <div className="mb-9 flex items-center justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-lg text-violet-300 shadow-lg shadow-violet-500/10">
                ✦
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Developer Playground
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Next.js{" "}
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Lab.
              </span>
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Explore rendering strategies and React architecture.
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 sm:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
              System Online
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/[0.08] hover:shadow-xl hover:shadow-violet-500/[0.08]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-medium tracking-widest text-zinc-600 transition-colors group-hover:text-violet-300">
                  {link.number}
                </span>
                <span className="text-xl text-zinc-600 transition-all duration-300 group-hover:rotate-12 group-hover:scale-125 group-hover:text-violet-300">
                  {link.icon}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-zinc-300 transition-colors group-hover:text-white">
                  {link.name}
                </span>
                <span className="translate-x-[-5px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                  <span className="text-violet-300">↗</span>
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-600">
            Rendering Experiments
          </span>
          <span className="font-mono text-[10px] text-zinc-600">
            NEXT.JS / REACT
          </span>
        </div>
      </div>
    </header>
  );
}
