"use client";

import Image from "next/image";
import { useState } from "react";
import { AGENDA_VIDEO } from "./agenda-copy";

/** Lite YouTube embed: local poster + play; the youtube-nocookie iframe mounts only after a click. */
export function AgendaVideo({ playLabel }: { playLabel: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="ag-video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${AGENDA_VIDEO.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={AGENDA_VIDEO.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className="ag-video-poster" onClick={() => setPlaying(true)} aria-label={`${playLabel}: ${AGENDA_VIDEO.title}`}>
          <Image src={AGENDA_VIDEO.thumb} alt="" fill sizes="(max-width: 1200px) 100vw, 1200px" quality={80} />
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
