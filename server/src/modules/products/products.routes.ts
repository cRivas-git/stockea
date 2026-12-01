import { Router } from 'express';
import {
    createProduct,
    deleteProduct,
    getProductBySku,
    getProducts,
    restoreProduct,
    updateProduct
} from "./products.controller.ts";


const router = Router();

router.get('/', getProducts);
router.get('/:sku', getProductBySku);
router.post('/', createProduct);
router.patch('/:id', updateProduct);
router.delete('/:id', deleteProduct);
router.patch('/:id/restore', restoreProduct);

export default router;
