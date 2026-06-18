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
      heroDescription: "An exclusive sanctuary where high-performance RC motorsport meets artisanal coffee culture.",
      heroBtnPrimary: "Reserve Track Time",
      heroBtnSecondary: "Explore Experiences",
      statTracksValue: "3",
      statTracksLabel: "Pro Tracks",
      statOriginsValue: "24",
      statOriginsLabel: "Single Origins",
      statMembersValue: "500",
      statMembersLabel: "Club Members",
      statYearsValue: "3",
      statYearsLabel: "Years of Excellence",
      brandStoryTitle: "The RC Track Café Experience",
      brandStoryPara1: "Founded on a shared obsession for mechanical perfection and exceptional coffee, RC Track Café is Dubai's first venue to bridge the gap between high-end motorsport and artisanal café culture.",
      brandStoryPara2: "Our tracks are meticulously designed for 1:10 and 1:28 scale racing, featuring telemetry timing systems and VIP pit areas. Meanwhile, our baristas pull espresso shots from rare single-origin beans, ensuring that whether you're behind the transmitter or a cup of coffee, you experience nothing but the best.",
      ctaTitle: "Ready to Race?",
      ctaDescription: "Secure your track time or VIP pit space in advance. Members enjoy priority booking and exclusive track configurations.",
      ctaBtnText: "Book Your Experience",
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
