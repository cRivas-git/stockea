import * as productsRepository from "../products/products.repository.ts";
import type { Request, Response } from "express";
import {createProductSchema, productIdSchema, productSkuSchema, updateProductSchema} from "./products.schema.ts";


export const getProducts = async (req: Request, res: Response) => {

    const products = await productsRepository.getProducts();
    res.json(products);

}

export const getProductBySku = async (req: Request, res: Response) => {

    const { sku } = productSkuSchema.parse(req.params);
    const product = await productsRepository.getProductBySku(sku)
    if (!product) return res.status(404).json({message: 'Producto no encontrado'})

    res.json(product);

}

export const createProduct = async (req: Request, res: Response) => {

    const data = createProductSchema.parse(req.body);
    const product = await productsRepository.createProduct(data);
    res.status(201).json(product);

}

export const updateProduct = async (req: Request, res: Response) => {
    const { id } = productIdSchema.parse(req.params);
    const data = updateProductSchema.parse(req.body);
    const product = await productsRepository.updateProduct(id, data)
    if(!product) return res.status(404).json({message: 'Producto no encontrado'});
    res.json(product);
}


export const deleteProduct = async (req: Request, res: Response) => {

    const { id } = productIdSchema.parse(req.params);
    const product = await productsRepository.deleteProduct(id);
    if(!product) return res.status(404).json({message: 'Producto no encontrado'});
    res.json(product);
}

export const restoreProduct = async (req: Request, res: Response) => {
    const { id } = productIdSchema.parse(req.params);
    const product = await productsRepository.restoreProduct(id);
    if(!product) return res.status(404).json({message: 'Producto no encontrado'});
    res.json(product);
}

