import Link from "next/link";

const scenes = [
  {
    id: "synthcity",
    name: "SynthCity",
    description:
      "Infinite procedural cyberpunk city. Neon lights, flying cars, and synthwave radio.",
    tags: ["Cyberpunk", "Night", "Neon"],
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b border-white/10 px-6 py-4">
        <h1 className="text-2xl font-bold tracking-tight font-[family-name:var(--font-geist-mono)]">
          Cozy Backgrounds
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Real-time interactive scenes for your screen
        </p>
      </header>

      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {scenes.map((scene) => (
            <Link
              key={scene.id}
              href={`/scene/${scene.id}`}
              className="group block rounded-xl border border-white/10 bg-white/5 p-6 transition-all hover:border-white/25 hover:bg-white/10"
            >
              <h2 className="text-xl font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
                {scene.name}
              </h2>
              <p className="text-sm text-zinc-400 mb-4">{scene.description}</p>
              <div className="flex gap-2">
                {scene.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 rounded-full bg-white/10 text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
