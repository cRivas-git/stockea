import {integer, varchar, pgTable, boolean, timestamp, snakeCase} from "drizzle-orm/pg-core";

export type NewProduct = typeof productsTable.$inferInsert;
export type Product = typeof productsTable.$inferSelect;

export const categories = pgTable("categories",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({length: 50}).notNull().unique(),

})

export const productsTable = snakeCase.table("products",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    sku: varchar({length: 50}).notNull().unique(),
    barcode: varchar({length: 50}).unique(),
    name: varchar({length: 255}).notNull(),
    price: integer().notNull(),
    stock: integer().notNull(),
    unit: varchar({length: 10}).notNull().default('un'),
    active: boolean().notNull().default(true),
    deletedAt: timestamp(),
    createdAt: timestamp().notNull().defaultNow(),
    updatedAt: timestamp().notNull().defaultNow(),
    categoryId: integer().references(() => categories.id)
})