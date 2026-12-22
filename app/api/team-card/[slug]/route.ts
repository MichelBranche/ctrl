import { getPublicTeam } from "@/lib/site-team";
import { locales, type Locale } from "@/lib/i18n";

const escapeXml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&apos;",
}[char]!));

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const team = await getPublicTeam();
  const member = team.find((item) => item.slug === slug);
  if (!member || !member.photo) return new Response("Not found", { status: 404 });

  const requestedLocale = new URL(request.url).searchParams.get("lang");
  const lang: Locale = locales.includes(requestedLocale as Locale) ? (requestedLocale as Locale) : "it";
  const name = escapeXml(member.name);
  const role = escapeXml(member.role[lang]);
  const photoUrl = new URL(member.photo, "https://www.ctrlagency.dev");
  const photoResponse = await fetch(photoUrl, { cache: "force-cache" });
  const photoType = photoResponse.headers.get("content-type")?.split(";")[0] ?? "image/webp";
  const photo = photoResponse.ok && photoType.startsWith("image/")
    ? `data:${photoType};base64,${Buffer.from(await photoResponse.arrayBuffer()).toString("base64")}`
    : photoUrl.href;
  const safePhoto = escapeXml(photo);
  const titleSize = Math.min(48, 620 / Math.max(member.name.length * 0.56, 1));

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 640 900" width="640" height="900">
  <rect width="640" height="900" fill="#f2f0e9"/>
  <path d="M0 0h640v22H0z" fill="#ff572c"/>
  <text x="44" y="94" fill="#111" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="800" letter-spacing="-2">CTRL<tspan dx="3" dy="-18" font-size="17">®</tspan></text>
  <text x="596" y="91" text-anchor="end" fill="#6b6861" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="3">TEAM PASS</text>
  <rect x="44" y="132" width="552" height="414" rx="8" fill="#d5d0c4"/>
  <image href="${safePhoto}" xlink:href="${safePhoto}" x="44" y="132" width="552" height="414" preserveAspectRatio="xMidYMid slice"/>
  <path d="M44 568h552v2H44z" fill="#ff572c"/>
  <text x="44" y="650" fill="#111" font-family="Arial, Helvetica, sans-serif" font-size="${titleSize.toFixed(1)}" font-weight="700" letter-spacing="-1.6">${name}</text>
  <text x="44" y="696" fill="#35332f" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="500">${role}</text>
  <path d="M44 738h552" stroke="#c9c4ba" stroke-width="2"/>
  <text x="44" y="788" fill="#706d66" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="2.5">AOSTA · ITALIA</text>
  <text x="596" y="788" text-anchor="end" fill="#706d66" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="1.7">CTRLAGENCY.DEV</text>
  <circle cx="566" cy="850" r="3" fill="#ff572c"/><circle cx="580" cy="850" r="3" fill="#ff572c"/><circle cx="594" cy="850" r="3" fill="#ff572c"/>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

