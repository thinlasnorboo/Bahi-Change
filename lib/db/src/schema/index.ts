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
