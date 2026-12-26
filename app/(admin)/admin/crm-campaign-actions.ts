"use server";
import { revalidatePath } from "next/cache";
import { guardSection } from "@/lib/admin";
import { logAction } from "@/lib/audit";
import { setCampaignFocus } from "@/lib/crm-campaign";
import { CRM_HOME } from "@/lib/crm-nav";

export async function setCampaignFocusAction(input: {
  regionSlug: string;
  sector: string;
  active: boolean;
  targetLeads: number | null;
}): Promise<{ ok: true } | { error: string }> {
  const me = await guardSection("crm");
  const result = await setCampaignFocus({ ...input, userId: me.id });
  if ("error" in result) return result;
  await logAction(input.active ? "crm.campaign_focus" : "crm.campaign_unfocus", { type: "crm", id: input.regionSlug }, {
    region: input.regionSlug, sector: input.sector, target: input.targetLeads,
  }).catch(() => {});
  revalidatePath(CRM_HOME);
  return { ok: true };
}
