import { Router, type IRouter } from "express";
import { db, themeSettingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  GetThemeSettingsResponse,
  UpdateThemeSettingsBody,
  UpdateThemeSettingsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

async function ensureDefaultSettings() {
  const existing = await db.select().from(themeSettingsTable).limit(1);
  if (existing.length === 0) {
    await db.insert(themeSettingsTable).values({
      siteName: "LA RC Hub & Cafe",
      tagline: "Precision. Passion. Coffee.",
      primaryColor: "0 84% 60%",
      logoUrl: "/logo.jpeg",
      heroSliderImages: JSON.stringify([
        { id: 1, url: "/ref1.png", caption: "Championship Track" },
        { id: 2, url: "/ref2.png", caption: "Artisan Coffee Bar" },
      ]),
      contactEmail: "concierge@rctrackcafe.com",
      contactPhone: "+971 4 123 4567",
      address: "Dubai Autodrome Circuit, Motor City, Dubai, UAE",
    });
  }
}

ensureDefaultSettings().catch(() => {});

router.get("/theme", async (_req, res): Promise<void> => {
  const [settings] = await db.select().from(themeSettingsTable).limit(1);
  if (!settings) {
    res.status(404).json({ error: "Theme settings not found" });
    return;
  }
  res.json(GetThemeSettingsResponse.parse(settings));
});

router.put("/theme", async (req, res): Promise<void> => {
  const parsed = UpdateThemeSettingsBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error }); return; }
  const [existing] = await db.select().from(themeSettingsTable).limit(1);
  if (!existing) {
    res.status(404).json({ error: "Theme settings not found" });
    return;
  }
  const [updated] = await db.update(themeSettingsTable).set(parsed.data).where(eq(themeSettingsTable.id, existing.id)).returning();
  res.json(UpdateThemeSettingsResponse.parse(updated));
});

export default router;
