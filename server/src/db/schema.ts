import {integer, varchar, pgTable, boolean, timestamp, snakeCase, uuid, pgEnum} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export type NewProduct = typeof productsTable.$inferInsert;
export type Product = typeof productsTable.$inferSelect;

export type NewUser = typeof usersTable.$inferInsert;
export type User = typeof usersTable.$inferSelect;

export const roleEnum = pgEnum("role", ["admin", "worker"])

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
    updatedAt: timestamp().notNull().defaultNow().$onUpdate(() => new Date()),
    categoryId: integer().references(() => categories.id)
})

export const usersTable = snakeCase.table("users",{
    id: uuid().primaryKey().default(sql`uuidv7()`),
    name: varchar({length: 150}).notNull(),
    lastname: varchar({length: 150}).notNull(),
    username: varchar({length: 30}).notNull().unique(),
    passwordHash: varchar({length: 255}).notNull(),
    role: roleEnum().notNull().default('worker'),
    createdAt: timestamp().defaultNow(),
    updatedAt: timestamp().defaultNow().$onUpdate(() => new Date()),
    deletedAt: timestamp(),
})