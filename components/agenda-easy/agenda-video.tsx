"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AGENDA_FILM } from "./agenda-copy";

/** Local explainer: poster until play, then the MP4 mounts. No autoplay. */
export function AgendaFilm({ playLabel, title }: { playLabel: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  return (
    <div className="ag-video">
      {playing ? (
        <video
          ref={video}
          className="ag-video-file"
          src={AGENDA_FILM.src}
          poster={AGENDA_FILM.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
        />
      ) : (
        <button type="button" className="ag-video-poster" onClick={() => setPlaying(true)} aria-label={`${playLabel}: ${title}`}>
          <Image src={AGENDA_FILM.poster} alt="" fill sizes="(max-width: 1200px) 100vw, 1200px" quality={90} />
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
