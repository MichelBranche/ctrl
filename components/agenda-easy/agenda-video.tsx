"use client";

import Image from "next/image";
import { useState } from "react";

/** Official product demo from the Agenda Easy repo, played only after a click. */
export function AgendaDemo({ playLabel, title, poster }: { playLabel: string; title: string; poster: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="ag-video">
      {playing ? (
        <video className="ag-video-file" src="/images/agenda-easy/demo.mp4" controls autoPlay playsInline preload="metadata" poster={poster} />
      ) : (
        <button type="button" className="ag-video-poster" onClick={() => setPlaying(true)} aria-label={`${playLabel}: ${title}`}>
          <Image src={poster} alt="" fill sizes="(max-width: 1200px) 100vw, 1200px" quality={80} />
          <span className="ag-video-play" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
