import Link from "next/link";

const scenes = [
  {
    id: "synthcity",
    name: "SynthCity",
    description:
      "Infinite procedural cyberpunk city. Neon lights, flying cars, and synthwave radio.",
    tags: ["Cyberpunk", "Night", "Neon"],
    gradient: "from-cyan-500/20 via-blue-500/20 to-purple-500/20",
    accentColor: "cyan",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-8 h-8"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z"
        />
      </svg>
    ),
  },
];

function ParticleField() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            left: `${Math.random() * 100}%`,
            background: `hsl(${200 + Math.random() * 60}, 80%, 70%)`,
            animation: `float-up ${15 + Math.random() * 20}s linear infinite`,
            animationDelay: `${Math.random() * 20}s`,
            opacity: 0.3,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen aurora-bg relative">
      <ParticleField />

      {/* Decorative gradient orbs */}
      <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <header className="relative z-10 px-8 pt-12 pb-8 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth={2}
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight font-[family-name:var(--font-geist-mono)]">
            Cozy Backgrounds
          </h1>
        </div>
        <p className="text-base text-zinc-400 ml-[52px]">
          Real-time interactive scenes for your screen. Pick a vibe, set a mood.
        </p>

        {/* Section label */}
        <div className="mt-12 flex items-center gap-4">
          <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-widest font-[family-name:var(--font-geist-mono)]">
            Scenes
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
        </div>
      </header>

      <main className="flex-1 px-8 pb-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {scenes.map((scene) => (
            <Link
              key={scene.id}
              href={`/scene/${scene.id}`}
              className="card-glow group block rounded-2xl bg-white/[0.03] backdrop-blur-sm p-6 transition-all duration-300 hover:bg-white/[0.07] hover:translate-y-[-2px] hover:shadow-xl hover:shadow-black/20"
            >
              {/* Card top gradient */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${scene.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-white/[0.06] flex items-center justify-center mb-5 text-zinc-400 group-hover:text-cyan-400 transition-colors duration-300 group-hover:bg-white/[0.1]">
                  {scene.icon}
                </div>

                <h2 className="text-xl font-semibold mb-2 group-hover:text-white transition-colors duration-300">
                  {scene.name}
                </h2>
                <p className="text-sm text-zinc-500 mb-5 leading-relaxed group-hover:text-zinc-400 transition-colors duration-300">
                  {scene.description}
                </p>

                {/* Tags */}
                <div className="flex gap-2 mb-5">
                  {scene.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-white/[0.06] text-zinc-400 border border-white/[0.06] group-hover:border-white/10 group-hover:text-zinc-300 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Launch indicator */}
                <div className="flex items-center gap-2 text-xs text-zinc-600 group-hover:text-cyan-400/80 transition-colors duration-300">
                  <span className="font-[family-name:var(--font-geist-mono)]">
                    Launch scene
                  </span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}

          {/* Coming soon placeholder card */}
          <div className="group block rounded-2xl border border-dashed border-white/[0.08] bg-transparent p-6 flex flex-col items-center justify-center min-h-[260px]">
            <div className="w-12 h-12 rounded-full bg-white/[0.03] flex items-center justify-center mb-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                className="w-6 h-6 text-zinc-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
            </div>
            <p className="text-sm text-zinc-600 font-[family-name:var(--font-geist-mono)]">
              More scenes coming soon
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] px-8 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <p className="text-xs text-zinc-600 font-[family-name:var(--font-geist-mono)]">
            Cozy Backgrounds
          </p>
          <p className="text-xs text-zinc-700">
            ambient scenes for focus & relaxation
          </p>
        </div>
      </footer>
    </div>
  );
}
