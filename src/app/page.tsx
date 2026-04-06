import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
      <header className="border-b border-border px-6 py-5">
        <h1 className="text-xl font-semibold tracking-tight font-mono">
          Cozy Backgrounds
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Interactive scenes for your screen
        </p>
      </header>

      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {scenes.map((scene) => (
            <Link key={scene.id} href={`/scene/${scene.id}`}>
              <Card className="h-full transition-colors hover:bg-accent/50 cursor-pointer">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{scene.name}</CardTitle>
                  <CardDescription>{scene.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {scene.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
