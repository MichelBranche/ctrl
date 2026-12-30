import { AgendaEasyPage, agendaEasyMetadata as productMetadata } from "@/components/pages/agenda-easy-page";
import type { Locale } from "@/lib/i18n";
import type { Metadata } from "next";

/** Kept so /projects/webapps/agenda-easy still resolves; the product page lives at /agenda-easy. */
export const AGENDA_EASY_PATH = "/projects/webapps/agenda-easy";

export function agendaEasyMetadata(lang: Locale): Metadata {
  return productMetadata(lang);
}

export function AgendaEasyView({ lang }: { lang: Locale }) {
  return <AgendaEasyPage lang={lang} />;
}
