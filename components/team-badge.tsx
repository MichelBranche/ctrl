"use client";

import Lanyard from "@/components/Lanyard";
import type { TeamMember } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { TeamSocials } from "@/components/team-socials";

const FOUNDERS = new Set(["michel-branche", "kallebe-gallo"]);

/** A 3D CTRL badge using the member's existing portrait and the studio ribbon. */
export function TeamBadge({ member, lang }: { member: TeamMember; lang: Locale }) {
  const founder = FOUNDERS.has(member.slug);

  return (
    <li className="tb" data-founder={founder ? "true" : undefined}>
      <div className="tb-lanyard" aria-hidden="true">
        <Lanyard
          frontImage={`/api/team-card/${member.slug}?lang=${lang}`}
          backImage="/images/team-badge/card-back.svg"
          strapImage="/images/team-badge/ribbon.webp"
          finish={founder ? "holographic" : "metallic"}
          size={0.56}
          metal={founder ? "gold" : "silver"}
          gravity={1.4}
          breeze={0.12}
        />
      </div>
      <div className="tb-details">
        <h2 className="tb-sr-only" id={`tb-${member.slug}`}>{member.name}</h2>
        <p className="tb-sr-only">{member.role[lang]}</p>
        <TeamSocials socials={member.socials} name={member.name} lang={lang} />
      </div>
    </li>
  );
}

