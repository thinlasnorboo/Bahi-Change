import { Router, type IRouter } from "express";
import { db, shopProductsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  ListShopProductsResponse,
  CreateShopProductBody,
  UpdateShopProductParams,
  UpdateShopProductBody,
  DeleteShopProductParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const SEED_PRODUCTS = [
  { name: "RC Café Classic Tee", description: "Premium cotton t-shirt with embroidered RC Track Café logo. Race-day comfort meets café culture.", price: 450, category: "apparel", imageUrl: null, inStock: true, featured: true, sortOrder: 1 },
  { name: "Pro Racing Gloves", description: "Lightweight mesh racing gloves for precision transmitter control. Used by our championship regulars.", price: 890, category: "racing-gear", imageUrl: null, inStock: true, featured: true, sortOrder: 2 },
  { name: "RC Track Café Cap", description: "Structured cap with embroidered logo and adjustable strap. Sun protection on the circuit.", price: 320, category: "apparel", imageUrl: null, inStock: true, featured: false, sortOrder: 3 },
  { name: "Single Origin Coffee Box", description: "Curated box of 3 single-origin coffees from our artisan bar. Ethiopian, Colombian, and Kenyan.", price: 1200, category: "coffee", imageUrl: null, inStock: true, featured: true, sortOrder: 4 },
  { name: "RC Starter Kit", description: "Everything a beginner needs: 1:28 scale RC car, transmitter, battery pack, and charging cable.", price: 4500, category: "rc-cars", imageUrl: null, inStock: true, featured: false, sortOrder: 5 },
  { name: "Track Day Tumbler", description: "Insulated stainless steel tumbler with RC Track Café livery. Keeps your brew hot lap after lap.", price: 580, category: "accessories", imageUrl: null, inStock: true, featured: false, sortOrder: 6 },
  { name: "Championship Trophy Mug", description: "Ceramic mug shaped like our podium trophy. The ultimate fan piece.", price: 380, category: "accessories", imageUrl: null, inStock: false, featured: false, sortOrder: 7 },
  { name: "RC Precision Tool Kit", description: "12-piece toolkit for RC car maintenance and tuning — hex keys, screwdrivers, and more.", price: 1600, category: "racing-gear", imageUrl: null, inStock: true, featured: false, sortOrder: 8 },
];

async function seedIfEmpty() {
  const existing = await db.select().from(shopProductsTable).limit(1);
  if (existing.length === 0) {
    await db.insert(shopProductsTable).values(SEED_PRODUCTS.map(p => ({ ...p })));
  }
}

seedIfEmpty().catch(() => {});

router.get("/shop/products", async (_req, res): Promise<void> => {
  const products = await db.select().from(shopProductsTable).orderBy(shopProductsTable.sortOrder, shopProductsTable.id);
  res.json(ListShopProductsResponse.parse(products));
});

router.post("/shop/products", async (req, res): Promise<void> => {
  const parsed = CreateShopProductBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error }); return; }
  const [product] = await db.insert(shopProductsTable).values(parsed.data).returning();
  res.status(201).json(product);
});

router.patch("/shop/products/:id", async (req, res): Promise<void> => {
  const params = UpdateShopProductParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error }); return; }
  const parsed = UpdateShopProductBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error }); return; }
  const [updated] = await db.update(shopProductsTable).set(parsed.data).where(eq(shopProductsTable.id, params.data.id)).returning();
  if (!updated) { res.status(404).json({ error: "Not found" }); return; }
  res.json(updated);
});

router.delete("/shop/products/:id", async (req, res): Promise<void> => {
  const params = DeleteShopProductParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error }); return; }
  const [deleted] = await db.delete(shopProductsTable).where(eq(shopProductsTable.id, params.data.id)).returning();
  if (!deleted) { res.status(404).json({ error: "Not found" }); return; }
  res.status(204).end();
});

export default router;
