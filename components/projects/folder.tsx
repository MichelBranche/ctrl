"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import "./folder.css";

gsap.registerPlugin(useGSAP);

export type FolderItem = {
  title: string;
  image?: string;
  href?: string;
  alt?: string;
  description?: string;
};

export type FolderMode = "flap" | "book";
export type FolderVariant = "solid" | "glass" | "matte";
export type FolderTheme = "dark" | "light";

export type FolderProps = {
  items?: FolderItem[];
  children?: ReactNode;
  label?: string;
  countLabel?: string;
  mode?: FolderMode;
  variant?: FolderVariant;
  color?: string;
  paperColor?: string;
  tilt?: number;
  bounce?: number;
  theme?: FolderTheme;
  frost?: number;
  size?: number;
  speed?: number;
  peek?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onItemClick?: (item: FolderItem, index: number) => void;
  className?: string;
  openHint?: string;
  closeHint?: string;
  prevLabel?: string;
  nextLabel?: string;
};

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function Folder({
  items = [],
  label,
  countLabel,
  mode = "flap",
  variant = "solid",
  color = "#1d1d1c",
  paperColor = "#f2f1ec",
  tilt = 0.35,
  bounce = 0.35,
  theme = "dark",
  frost = 0.28,
  size = 1,
  speed = 1,
  peek = true,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onItemClick,
  className = "",
  openHint = "Open folder",
  closeHint = "Close folder",
  prevLabel = "Previous project",
  nextLabel = "Next project",
}: FolderProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tiltEl = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const sheets = useRef<HTMLDivElement>(null);
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const [hovered, setHovered] = useState(false);
  const [page, setPage] = useState(0);
  const open = openProp ?? uncontrolled;
  const tiltAmt = clamp(tilt, 0, 1.5);
  const bounceAmt = clamp(bounce, 0, 1);
  const duration = reduced() ? 0 : 0.55 / Math.max(speed, 0.2);

  const setOpen = useCallback((next: boolean) => {
    if (openProp === undefined) setUncontrolled(next);
    onOpenChange?.(next);
  }, [onOpenChange, openProp]);

  useGSAP(() => {
    const el = tiltEl.current;
    if (!el) return;
    const sheetsEls = sheets.current?.querySelectorAll<HTMLElement>("[data-fd-sheet]");
    if (!sheetsEls?.length) return;
    const overshoot = reduced() ? 0 : bounceAmt;
    const ease = overshoot > 0.05 ? `back.out(${1 + overshoot * 1.4})` : "power3.out";

    if (mode === "book") {
      gsap.to(sheetsEls, {
        rotateY: 0,
        rotate: (i) => (hovered && peek && !open ? (i - 1) * 3 : 0),
        x: (i) => {
          if (open) return (i - page) * 14;
          return hovered && peek ? (i - 1) * 7 : 0;
        },
        y: (i) => {
          if (open) return i === page ? -78 : -16;
          if (hovered && peek) return -26 - i * 7;
          return 8;
        },
        z: (i) => (open && i === page ? 30 : i),
        autoAlpha: (i) => {
          if (open) return i === page || i === page + 1 ? 1 : 0;
          return hovered && peek && i < 3 ? 1 : 0;
        },
        zIndex: (i) => (open ? (i === page ? 30 : 12) : 4 + i),
        duration,
        ease,
        overwrite: true,
        stagger: reduced() ? 0 : 0.03,
      });
    } else {
      const spread = Math.min(items.length, 6);
      gsap.to(sheetsEls, {
        y: (i) => {
          if (open) return -78 - (i % 3) * 6;
          if (hovered && peek) return -24 - (i % 3) * 8;
          return 8;
        },
        x: (i) => {
          if (hovered && peek && !open) return (i - 1) * 6;
          if (!open) return 0;
          const mid = (spread - 1) / 2;
          return (i - mid) * 22;
        },
        rotate: (i) => {
          if (!open) return hovered && peek ? (i - 1) * 2.4 : 0;
          const mid = (spread - 1) / 2;
          return (i - mid) * 4.5;
        },
        autoAlpha: (i) => {
          if (open) return 1;
          return hovered && peek && i < 3 ? 1 : 0;
        },
        zIndex: (i) => (open ? 20 + i : 4 + i),
        duration,
        ease,
        overwrite: true,
        stagger: reduced() ? 0 : 0.035,
      });
    }
  }, { dependencies: [open, hovered, page, mode, peek, items.length, duration, bounceAmt] });

  useEffect(() => {
    if (!open) return;
    const node = root.current;
    const focusables = () => Array.from(node?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);
    const firstSheet = sheets.current?.querySelector<HTMLElement>("a[href]");
    firstSheet?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        button.current?.focus();
        return;
      }
      if (mode === "book" && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
        event.preventDefault();
        setPage((current) => clamp(current + (event.key === "ArrowRight" ? 1 : -1), 0, Math.max(items.length - 1, 0)));
        return;
      }
      if (event.key !== "Tab") return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPointer = (event: PointerEvent) => {
      if (!node?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => document.addEventListener("pointerdown", onPointer), 0);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, mode, items.length, setOpen]);

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced() || tiltAmt === 0 || event.pointerType !== "mouse") return;
    const box = stage.current?.getBoundingClientRect();
    const el = tiltEl.current;
    if (!box || !el) return;
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    gsap.to(el, { rotateY: px * 10 * tiltAmt, rotateX: -py * 8 * tiltAmt, duration: 0.45, ease: "power3.out", overwrite: "auto" });
  };

  const onLeave = () => {
    setHovered(false);
    if (tiltEl.current) gsap.to(tiltEl.current, { rotateX: 0, rotateY: 0, duration: reduced() ? 0 : 0.5, ease: "power3.out" });
  };

  const onButtonKey = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(!open);
    }
  };

  const style = {
    "--fd-color": color,
    "--fd-paper": paperColor,
    "--fd-frost": String(frost),
    "--fd-size": String(size),
  } as CSSProperties;

  return (
    <div
      ref={root}
      className={`fd ${className}`.trim()}
      data-mode={mode}
      data-variant={variant}
      data-theme={theme}
      data-open={open ? "" : undefined}
      data-peek={hovered && peek && !open ? "" : undefined}
      style={style}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div
        className="fd-stage"
        ref={stage}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a, button")) return;
          setOpen(!open);
        }}
      >
        <div className="fd-tilt" ref={tiltEl}>
          <div className="fd-back" aria-hidden="true" />
          <div className="fd-sheets" ref={sheets} id={`${id}-sheets`} inert={!open}>
            {items.map((item, index) => {
              const inner = (
                <>
                  <span className="fd-sheet-media">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(max-width: 760px) 70vw, 280px"
                        quality={90}
                      />
                    ) : (
                      <span className="fd-sheet-fallback">{item.title}</span>
                    )}
                  </span>
                  <span className="fd-sheet-title">{item.title}</span>
                </>
              );
              return item.href ? (
                <Link
                  key={`${item.href}-${index}`}
                  href={item.href}
                  className="fd-sheet"
                  data-fd-sheet
                  data-current={mode === "book" && index === page ? "" : undefined}
                  tabIndex={open ? 0 : -1}
                  aria-hidden={!open}
                  onClick={() => onItemClick?.(item, index)}
                >
                  {inner}
                </Link>
              ) : (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  className="fd-sheet"
                  data-fd-sheet
                  tabIndex={open ? 0 : -1}
                  onClick={() => onItemClick?.(item, index)}
                >
                  {inner}
                </button>
              );
            })}
          </div>
          <div className="fd-front" aria-hidden="true" />
          <button
            ref={button}
            type="button"
            className="fd-tab"
            aria-expanded={open}
            aria-controls={`${id}-sheets`}
            aria-label={`${label ?? "Folder"}: ${open ? closeHint : openHint}`}
            onClick={() => setOpen(!open)}
            onKeyDown={onButtonKey}
          >
            <span className="fd-tab-label">{label}</span>
            {countLabel ? <span className="fd-tab-count">{countLabel}</span> : null}
          </button>
        </div>
      </div>
      <noscript>
        <ul className="fd-noscript">
          {items.filter((item) => item.href).map((item) => (
            <li key={item.href}><a href={item.href}>{item.title}</a></li>
          ))}
        </ul>
      </noscript>
      {mode === "book" && open && items.length > 1 ? (
        <div className="fd-leaf">
          <button type="button" className="fd-leaf-btn" aria-label={prevLabel} onClick={() => setPage((n) => clamp(n - 1, 0, items.length - 1))} disabled={page === 0}>
            <span aria-hidden="true">←</span>
          </button>
          <span className="fd-leaf-status">{page + 1} / {items.length}</span>
          <button type="button" className="fd-leaf-btn" aria-label={nextLabel} onClick={() => setPage((n) => clamp(n + 1, 0, items.length - 1))} disabled={page === items.length - 1}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
