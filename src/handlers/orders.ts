import { Router, Request, Response } from 'express';
import { OrderStore, Order, OrderWithProducts } from '../models/order';
import { verifyAuthToken, AuthRequest } from '../middleware/auth';

const router = Router();
const store = new OrderStore();

router.get('/', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const orders = await store.index();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

router.get('/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const order = await store.show(parseInt(req.params.id));
    res.json(order);
  } catch (error) {
    res.status(404).json({ error: (error as Error).message });
  }
});

router.post('/', verifyAuthToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const order: Order = {
      user_id: req.body.user_id || req.user?.id as number,
      status: req.body.status || 'active'
    };

    const newOrder = await store.create(order);
    res.json(newOrder);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.post('/:id/products', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const orderId = parseInt(req.params.id);
    const productId = parseInt(req.body.product_id);
    const quantity = parseInt(req.body.quantity);

    const addedProduct = await store.addProduct(orderId, productId, quantity);
    res.json(addedProduct);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.get('/users/:userId/current', verifyAuthToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = parseInt(req.params.userId);
    if (req.user?.id !== userId) {
      res.status(403).json({ error: 'Not authorized to view this order' });
      return;
    }
    
    const currentOrder = await store.currentOrderByUser(userId);
    res.json(currentOrder);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.get('/users/:userId/completed', verifyAuthToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = parseInt(req.params.userId);
    if (req.user?.id !== userId) {
      res.status(403).json({ error: 'Not authorized to view these orders' });
      return;
    }
    
    const completedOrders = await store.completedOrdersByUser(userId);
    res.json(completedOrders);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.put('/:id/status', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const updatedOrder = await store.updateStatus(parseInt(req.params.id), req.body.status);
    res.json(updatedOrder);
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

export default router;