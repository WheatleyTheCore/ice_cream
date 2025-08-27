import { relations } from "drizzle-orm";
import {
    integer,
    pgTable,
    varchar,
    timestamp,
    text,
    json,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    uuid: varchar({ length: 255 }).notNull(),
    name: varchar({ length: 255 }).notNull(),
    email: text().notNull().unique(),
});

export const icecream_shops = pgTable("icecream_shops", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    location: integer().notNull(),
    rating: varchar({ length: 255 }).notNull().unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
    deletedAt: timestamp("deleted_at"),
    photos: text(),
    menu_photos: text(),
    icecream_data: json().default({}),
});

export const icecream_shop_relations = relations(icecream_shops, ({ many }) => ({
    reviews: many(reviews),
    menu_photos: many(menu_photos),
    store_photos: many(store_photos)
}));

export const reviews = pgTable("reviews", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    icecream_shop_id: integer("icecream_shop_id"),
    created_at: timestamp().notNull().defaultNow(),
    review: text(),
});

export const review_relations = relations(reviews, ({ one }) => ({
    icecream_shop: one(icecream_shops, {
      fields: [reviews.icecream_shop_id],
      references: [icecream_shops.id]
    }),
}));

export const menu_photos = pgTable("menu_photos", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    created_at: timestamp().notNull().defaultNow(),
    icecream_shop_id: integer("icecream_shop_id"),
    file_location: text().unique(),
});

export const menu_photo_relations = relations(menu_photos, ({ one }) => ({
    icecream_shop: one(icecream_shops, {
      fields: [menu_photos.icecream_shop_id],
      references: [icecream_shops.id]
    }),
}));

export const store_photos = pgTable("store_photos", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    icecream_shop_id: integer("icecream_shop_id"),
    created_at: timestamp().notNull().defaultNow(),
    file_location: text().unique(),
});

export const store_photo_relations = relations(store_photos, ({ one }) => ({
    icecream_shop: one(icecream_shops, {
      fields: [store_photos.icecream_shop_id],
      references: [icecream_shops.id]
    }),
}));

// TODO: update to use relations: https://orm.drizzle.team/docs/relations
