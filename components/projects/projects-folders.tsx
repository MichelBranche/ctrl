"use client";

import { useState } from "react";
import { Folder, type FolderItem } from "@/components/projects/folder";

export type FolderCategory = {
  slug: string;
  label: string;
  countLabel: string;
  items: FolderItem[];
};

export type FoldersCopy = {
  openHint: string;
  closeHint: string;
  prevLabel: string;
  nextLabel: string;
};

export function ProjectsFolders({ folders, copy }: { folders: FolderCategory[]; copy: FoldersCopy }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="p-folders" aria-label={folders.map((folder) => folder.label).join(", ")}>
      <ul className="p-folders-row">
        {folders.map((folder) => (
          <li key={folder.slug} className="p-folders-item">
            <Folder
              label={folder.label}
              countLabel={folder.countLabel}
              items={folder.items}
              mode={folder.items.length > 6 ? "book" : "flap"}
              variant="glass"
              color="#1d1d1c"
              paperColor="#f2f1ec"
              theme="dark"
              tilt={0.32}
              bounce={0.28}
              frost={0.3}
              peek
              open={open === folder.slug}
              onOpenChange={(next) => setOpen(next ? folder.slug : (current) => (current === folder.slug ? null : current))}
              openHint={copy.openHint}
              closeHint={copy.closeHint}
              prevLabel={copy.prevLabel}
              nextLabel={copy.nextLabel}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
