"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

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
      {/* Top bar */}
      <div
        className={`flex items-center justify-between px-4 py-2 bg-black/80 border-b border-white/10 z-10 transition-opacity ${
          isFullscreen ? "opacity-0 hover:opacity-100" : ""
        }`}
      >
        <button
          onClick={() => router.push("/")}
          className="text-sm text-zinc-400 hover:text-white transition-colors"
        >
          &larr; Back
        </button>
        <span className="text-sm font-medium font-[family-name:var(--font-geist-mono)] text-zinc-300">
          {sceneId}
        </span>
        <button
          onClick={toggleFullscreen}
          className="text-sm text-zinc-400 hover:text-white transition-colors"
        >
          {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        </button>
      </div>

      {/* Scene iframe */}
      <iframe
        src={sceneSrc}
        className="flex-1 w-full border-0"
        allow="autoplay; fullscreen; pointer-lock"
        title={`Scene: ${sceneId}`}
      />
    </div>
  );
}
