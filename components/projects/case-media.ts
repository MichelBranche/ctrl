export type CaseShot = { src: string; kind: "cover" | "desktop" | "mobile" };

export type AllocatedShots = {
  main?: CaseShot;
  stack: CaseShot[];
  mobile?: CaseShot;
  /** Distinct shots that did not fit the gallery. Never a repeat of the hero or of another slot. */
  extra: CaseShot[];
};

/** Hero keeps the cover. Gallery takes the next distinct files: one large, up to two stacked, one phone. */
export function allocateShots(heroSrc: string | null | undefined, gallery: CaseShot[] | undefined): AllocatedShots {
  const seen = new Set<string>();
  if (heroSrc) seen.add(heroSrc);
  const unique = (gallery ?? []).filter((shot) => {
    if (!shot.src || seen.has(shot.src)) return false;
    seen.add(shot.src);
    return true;
  });
  const mobile = unique.find((shot) => shot.kind === "mobile");
  const desks = unique.filter((shot) => shot !== mobile);
  return {
    main: desks[0],
    stack: desks.slice(1, 3),
    mobile,
    extra: desks.slice(3),
  };
}
