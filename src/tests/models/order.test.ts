import { OrderStore, Order } from '../../models/order';
import { UserStore } from '../../models/user';
import { ProductStore } from '../../models/product';

const orderStore = new OrderStore();
const userStore = new UserStore();
const productStore = new ProductStore();

describe('Order Model', () => {
  let testUserId: number;
  let testProductId: number;
  let testOrderId: number;

  beforeAll(async () => {
    // Create test user
    const user = await userStore.create({
      username: 'testorderuser',
      first_name: 'Order',
      last_name: 'Test',
      password_digest: 'password123'
    });
    testUserId = user.id as number;

    // Create test product
    const product = await productStore.create({
      name: 'Test Order Product',
      price: 19.99,
      category: 'Test'
    });
    testProductId = product.id as number;
  });

  afterAll(async () => {
    // Clean up
    await userStore.delete(testUserId);
    await productStore.delete(testProductId);
  });

  it('should have an index method', () => {
    expect(orderStore.index).toBeDefined();
  });

  it('should have a show method', () => {
    expect(orderStore.show).toBeDefined();
  });

  it('should have a create method', () => {
    expect(orderStore.create).toBeDefined();
  });

  it('should have an addProduct method', () => {
    expect(orderStore.addProduct).toBeDefined();
  });

  it('should have a currentOrderByUser method', () => {
    expect(orderStore.currentOrderByUser).toBeDefined();
  });

  it('create method should add an order', async () => {
    const order: Order = {
      user_id: testUserId,
      status: 'active'
    };

    const result = await orderStore.create(order);
    testOrderId = result.id as number;
    
    expect(result.user_id).toEqual(testUserId);
    expect(result.status).toEqual('active');
  });

  it('addProduct method should add product to order', async () => {
    const result = await orderStore.addProduct(testOrderId, testProductId, 2);
    expect(result.order_id).toEqual(testOrderId);
    expect(result.product_id).toEqual(testProductId);
    expect(result.quantity).toEqual(2);
  });

  it('show method should return order with products', async () => {
    const result = await orderStore.show(testOrderId);
    expect(result.id).toEqual(testOrderId);
    expect(result.products).toBeDefined();
    expect(result.products?.length).toBeGreaterThan(0);
  });

  it('currentOrderByUser method should return current order', async () => {
    const result = await orderStore.currentOrderByUser(testUserId);
    expect(result.user_id).toEqual(testUserId);
    expect(result.status).toEqual('active');
  });

  it('updateStatus method should update order status', async () => {
    const result = await orderStore.updateStatus(testOrderId, 'completed');
    expect(result.status).toEqual('completed');
  });

  it('completedOrdersByUser should return completed orders', async () => {
    const result = await orderStore.completedOrdersByUser(testUserId);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].status).toEqual('completed');
  });
});