import { z } from "zod"

export const createProductSchema = z.object({
    sku: z.string().min(1).max(50),
    barcode: z.string().max(50).optional(),
    name: z.string().min(1).max(50),
    price: z.number().int().nonnegative(),
    stock: z.number().int().nonnegative(),
    unit: z.string().max(10).optional(),
    categoryId: z.number().int().positive().optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const productIdSchema = z.object({
    id: z.coerce.number().int().positive(),
})

export const productSkuSchema = z.object({
    sku: z.string().trim().min(1).max(50),
})