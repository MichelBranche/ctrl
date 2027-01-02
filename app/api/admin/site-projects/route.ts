import { getAdmin } from "@/lib/admin";
import { logAction } from "@/lib/audit";
import { dbConfigured } from "@/lib/db";
import { revalidateSiteProjects, setSiteProjectFeatured } from "@/lib/site-projects";
import { isFounder } from "@/lib/team-types";

const NO_STORE = { "Cache-Control": "private, no-store" };
const json = (body: unknown, status: number) => Response.json(body, { status, headers: NO_STORE });
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try { return Boolean(host) && new URL(origin).host === host; } catch { return false; }
}

async function guard(req: Request) {
  const admin = await getAdmin();
  if (!admin) return { error: json({ error: "Accedi di nuovo per continuare." }, 401) } as const;
  if (!isFounder(admin)) return { error: json({ error: "Questa sezione è riservata ai founder." }, 403) } as const;
  if (!sameOrigin(req)) return { error: json({ error: "Richiesta non valida." }, 403) } as const;
  if (!dbConfigured) return { error: json({ error: "Il database non è disponibile. Riprova più tardi." }, 503) } as const;
  return { admin } as const;
}

type Body = { slug?: unknown; featured?: unknown; featuredOrder?: unknown };

/** POST /api/admin/site-projects — founders only. Updates a project's featured flag and order. */
export async function POST(req: Request) {
  const gate = await guard(req);
  if ("error" in gate) return gate.error;
  const { admin } = gate;

  let body: Body;
  try { body = await req.json() as Body; } catch { return json({ error: "Richiesta non valida." }, 400); }
  const slug = typeof body.slug === "string" ? body.slug : "";
  if (!SLUG_RE.test(slug) || typeof body.featured !== "boolean") return json({ error: "Progetto non trovato." }, 400);
  const featuredOrder = typeof body.featuredOrder === "number" ? body.featuredOrder : body.featuredOrder == null ? null : Number.NaN;
  if (featuredOrder !== null && !Number.isFinite(featuredOrder)) return json({ error: "Ordine non valido." }, 400);

  try {
    const project = await setSiteProjectFeatured(slug, body.featured, featuredOrder);
    if (!project) return json({ error: "Progetto non trovato." }, 404);
    revalidateSiteProjects();
    await logAction("site_project.featured", { type: "site_project", id: slug }, { featured: project.featured, featuredOrder: project.featuredOrder }, admin);
    return json({ ok: true, project }, 200);
  } catch (error) {
    console.error("[admin] site-projects:", error instanceof Error ? error.message : error);
    return json({ error: "Non è stato possibile salvare. Riprova tra poco." }, 500);
  }
}
