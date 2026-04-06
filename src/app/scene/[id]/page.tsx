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
    <div className="flex flex-col h-screen bg-black">
      {/* Top bar */}
      <div
        className={`flex items-center justify-between px-5 py-3 bg-black/90 backdrop-blur-md border-b border-white/[0.06] z-10 transition-all duration-500 ${
          isFullscreen
            ? "opacity-0 hover:opacity-100 absolute top-0 left-0 right-0"
            : ""
        }`}
      >
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors duration-200 group"
        >
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4 transform group-hover:-translate-x-0.5 transition-transform duration-200"
          >
            <path
              fillRule="evenodd"
              d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z"
              clipRule="evenodd"
            />
          </svg>
          <span>Back</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-medium font-[family-name:var(--font-geist-mono)] text-zinc-300">
            {sceneId}
          </span>
        </div>

        <button
          onClick={toggleFullscreen}
          className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors duration-200 group"
        >
          <span>{isFullscreen ? "Exit" : "Fullscreen"}</span>
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4"
          >
            {isFullscreen ? (
              <path
                fillRule="evenodd"
                d="M3.28 2.22a.75.75 0 00-1.06 1.06L5.44 6.5H2.75a.75.75 0 000 1.5h4.5A.75.75 0 008 7.25v-4.5a.75.75 0 00-1.5 0v2.69L3.28 2.22zM13.5 2.75a.75.75 0 00-1.5 0v4.5c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-2.69l3.22-3.22a.75.75 0 00-1.06-1.06L13.5 5.44V2.75zM3.28 17.78a.75.75 0 01-1.06-1.06l3.22-3.22H2.75a.75.75 0 010-1.5h4.5c.414 0 .75.336.75.75v4.5a.75.75 0 01-1.5 0v-2.69l-3.22 3.22zM13.5 14.56l3.22 3.22a.75.75 0 001.06-1.06l-3.22-3.22h2.69a.75.75 0 000-1.5h-4.5a.75.75 0 00-.75.75v4.5a.75.75 0 001.5 0v-2.69z"
                clipRule="evenodd"
              />
            ) : (
              <path
                fillRule="evenodd"
                d="M4.25 2A2.25 2.25 0 002 4.25v2a.75.75 0 001.5 0v-2a.75.75 0 01.75-.75h2a.75.75 0 000-1.5h-2zM13.75 2a.75.75 0 000 1.5h2a.75.75 0 01.75.75v2a.75.75 0 001.5 0v-2A2.25 2.25 0 0015.75 2h-2zM2 13.75a.75.75 0 011.5 0v2c0 .414.336.75.75.75h2a.75.75 0 010 1.5h-2A2.25 2.25 0 012 15.75v-2zM16.5 13.75a.75.75 0 011.5 0v2A2.25 2.25 0 0115.75 18h-2a.75.75 0 010-1.5h2a.75.75 0 00.75-.75v-2z"
                clipRule="evenodd"
              />
            )}
          </svg>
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
