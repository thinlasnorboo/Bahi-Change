import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";

export const bookingsTable = pgTable("bookings", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  date: text("date").notNull(),
  time: text("time").notNull(),
  experienceType: text("experience_type").notNull(),
  specialRequests: text("special_requests"),
  status: text("status", { enum: ["pending", "confirmed", "cancelled"] }).notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const contactMessagesTable = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const menuItemsTable = pgTable("menu_items", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  price: integer("price").notNull(),
  category: text("category", { enum: ["espresso", "filter", "cold", "food", "specialty"] }).notNull(),
  featured: boolean("featured").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const shopProductsTable = pgTable("shop_products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  price: integer("price").notNull(),
  category: text("category").notNull().default("merchandise"),
  imageUrl: text("image_url"),
  inStock: boolean("in_stock").notNull().default(true),
  featured: boolean("featured").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const themeSettingsTable = pgTable("theme_settings", {
  id: serial("id").primaryKey(),
  siteName: text("site_name").notNull().default("LA RC Hub & Cafe"),
  tagline: text("tagline").notNull().default("Precision. Passion. Coffee."),
  primaryColor: text("primary_color").notNull().default("0 84% 60%"),
  logoUrl: text("logo_url").notNull().default("/logo.jpeg"),
  heroSliderImages: text("hero_slider_images").notNull().default("[]"),
  contactEmail: text("contact_email").notNull().default("concierge@rctrackcafe.com"),
  contactPhone: text("contact_phone").notNull().default("+971 4 123 4567"),
  address: text("address").notNull().default("Dubai Autodrome Circuit, Motor City, Dubai, UAE"),
  // Hero section
  heroDescription: text("hero_description").notNull().default("An exclusive sanctuary where high-performance RC motorsport meets artisanal coffee culture."),
  heroBtnPrimary: text("hero_btn_primary").notNull().default("Reserve Track Time"),
  heroBtnSecondary: text("hero_btn_secondary").notNull().default("Explore Experiences"),
  // Stats bar
  statTracksValue: text("stat_tracks_value").notNull().default("3"),
  statTracksLabel: text("stat_tracks_label").notNull().default("Pro Tracks"),
  statOriginsValue: text("stat_origins_value").notNull().default("24"),
  statOriginsLabel: text("stat_origins_label").notNull().default("Single Origins"),
  statMembersValue: text("stat_members_value").notNull().default("500"),
  statMembersLabel: text("stat_members_label").notNull().default("Club Members"),
  statYearsValue: text("stat_years_value").notNull().default("3"),
  statYearsLabel: text("stat_years_label").notNull().default("Years of Excellence"),
  // Brand story section
  brandStoryTitle: text("brand_story_title").notNull().default("The RC Track Café Experience"),
  brandStoryPara1: text("brand_story_para1").notNull().default("Founded on a shared obsession for mechanical perfection and exceptional coffee, RC Track Café is Dubai's first venue to bridge the gap between high-end motorsport and artisanal café culture."),
  brandStoryPara2: text("brand_story_para2").notNull().default("Our tracks are meticulously designed for 1:10 and 1:28 scale racing, featuring telemetry timing systems and VIP pit areas. Meanwhile, our baristas pull espresso shots from rare single-origin beans, ensuring that whether you're behind the transmitter or a cup of coffee, you experience nothing but the best."),
  // CTA section
  ctaTitle: text("cta_title").notNull().default("Ready to Race?"),
  ctaDescription: text("cta_description").notNull().default("Secure your track time or VIP pit space in advance. Members enjoy priority booking and exclusive track configurations."),
  ctaBtnText: text("cta_btn_text").notNull().default("Book Your Experience"),
});

export type Booking = typeof bookingsTable.$inferSelect;
export type InsertBooking = typeof bookingsTable.$inferInsert;
export type ContactMessage = typeof contactMessagesTable.$inferSelect;
export type InsertContactMessage = typeof contactMessagesTable.$inferInsert;
export type MenuItem = typeof menuItemsTable.$inferSelect;
export type InsertMenuItem = typeof menuItemsTable.$inferInsert;
export type ShopProduct = typeof shopProductsTable.$inferSelect;
export type InsertShopProduct = typeof shopProductsTable.$inferInsert;
export type ThemeSetting = typeof themeSettingsTable.$inferSelect;
export type InsertThemeSetting = typeof themeSettingsTable.$inferInsert;
