"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function SceneViewer() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const sceneId = params.id;
  const sceneSrc = `/api/scenes/${sceneId}/index.html`;

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <div
        className={`flex items-center justify-between px-4 py-2 border-b border-border bg-background/80 backdrop-blur-sm z-10 transition-opacity ${
          isFullscreen
            ? "opacity-0 hover:opacity-100 absolute top-0 left-0 right-0"
            : ""
        }`}
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/")}
        >
          &larr; Back
        </Button>
        <span className="text-sm font-medium font-mono text-muted-foreground">
          {sceneId}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleFullscreen}
        >
          {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        </Button>
      </div>

      <iframe
        src={sceneSrc}
        className="flex-1 w-full border-0"
        allow="autoplay; fullscreen; pointer-lock"
        title={`Scene: ${sceneId}`}
      />
    </div>
  );
}
