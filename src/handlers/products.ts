import { Router, Request, Response } from 'express';
import { ProductStore, Product } from '../models/product';
import { verifyAuthToken } from '../middleware/auth';

const router = Router();
const store = new ProductStore();

router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const products = await store.index();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await store.show(parseInt(req.params.id));
    res.json(product);
  } catch (error) {
    res.status(404).json({ error: (error as Error).message });
  }
});

router.post('/', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const product: Product = {
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description
    };

    const newProduct = await store.create(product);
    res.json(newProduct);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.put('/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const product: Partial<Product> = {
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description
    };

    const updatedProduct = await store.update(parseInt(req.params.id), product);
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.delete('/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const deleted = await store.delete(parseInt(req.params.id));
    res.json(deleted);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.get('/category/:category', async (req: Request, res: Response): Promise<void> => {
  try {
    const products = await store.productsByCategory(req.params.category);
    res.json(products);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

export default router;