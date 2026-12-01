import { db } from '../../db/index.ts'
import {type NewProduct, productsTable} from "../../db/schema.ts";
import {eq, isNull} from "drizzle-orm";

export const getProducts = async() => {
    return await db.select().from(productsTable).where(isNull(productsTable.deletedAt));
}

export const getProductBySku = async (sku: string) =>{

    const [product] = await db.select()
        .from(productsTable)
        .where(eq(productsTable.sku, sku));

    return product;
}

export const createProduct = async (data: NewProduct) => {
    const [product] = await db.insert(productsTable)
        .values(data)
        .returning();
    return product;
}

export const updateProduct = async (id:number, data: Partial<NewProduct>) => {
    const [product] = await db.update(productsTable)
        .set(data)
        .where(eq(productsTable.id, id))
        .returning();
    return product;
}

export const deleteProduct = async (id:number) => {
    const [product] = await db.update(productsTable)
        .set({deletedAt: new Date()})
        .where(eq(productsTable.id, id))
        .returning();

    return product;
}

export const restoreProduct  = async (id:number) => {

    const [product] = await db.update(productsTable)
        .set({deletedAt: null})
        .where(eq(productsTable.id, id))
        .returning();

    return product;
}