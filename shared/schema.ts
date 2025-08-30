import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const plantIdentifications = pgTable("plant_identifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  imageUrl: text("image_url").notNull(),
  plantName: text("plant_name"),
  scientificName: text("scientific_name"),
  commonNames: jsonb("common_names").$type<string[]>(),
  confidence: text("confidence"),
  careInstructions: jsonb("care_instructions").$type<{
    watering?: string;
    light?: string;
    temperature?: string;
    tips?: string[];
  }>(),
  description: text("description"),
  habitat: text("habitat"),
  identifiedAt: timestamp("identified_at").defaultNow(),
});

export const insertPlantIdentificationSchema = createInsertSchema(plantIdentifications).omit({
  id: true,
  identifiedAt: true,
});

export type InsertPlantIdentification = z.infer<typeof insertPlantIdentificationSchema>;
export type PlantIdentification = typeof plantIdentifications.$inferSelect;
