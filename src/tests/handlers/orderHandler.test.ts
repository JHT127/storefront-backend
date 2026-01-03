import supertest from 'supertest';
import app from '../../server';

const request = supertest(app);
let testToken: string;
let testUserId: number;
let testProductId: number;
let testOrderId: number;

describe('Order Handler', () => {
  beforeAll(async () => {
    // Create user and get token
    const userResponse = await request.post('/api/users').send({
      username: 'testorderhandler',
      first_name: 'Order',
      last_name: 'Handler',
      password: 'password123'
    });
    
    testToken = userResponse.body.token;
    testUserId = userResponse.body.user.id;

    // Create a product for testing
    const productResponse = await request
      .post('/api/products')
      .set('Authorization', `Bearer ${testToken}`)
      .send({
        name: 'Order Test Product',
        price: 29.99,
        category: 'Test'
      });
    
    testProductId = productResponse.body.id;
  });

  it('should create a new order with token', async () => {
    const response = await request
      .post('/api/orders')
      .set('Authorization', `Bearer ${testToken}`)
      .send({
        user_id: testUserId,
        status: 'active'
      });

    expect(response.status).toBe(200);
    expect(response.body.user_id).toEqual(testUserId);
    expect(response.body.status).toEqual('active');
    
    testOrderId = response.body.id;
  });

  it('should add product to order with token', async () => {
    const response = await request
      .post(`/api/orders/${testOrderId}/products`)
      .set('Authorization', `Bearer ${testToken}`)
      .send({
        product_id: testProductId,
        quantity: 2
      });

    expect(response.status).toBe(200);
    expect(response.body.order_id).toEqual(testOrderId);
    expect(response.body.product_id).toEqual(testProductId);
    expect(response.body.quantity).toEqual(2);
  });

  it('should get order by id with token', async () => {
    const response = await request
      .get(`/api/orders/${testOrderId}`)
      .set('Authorization', `Bearer ${testToken}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toEqual(testOrderId);
    expect(response.body.products).toBeDefined();
  });

  it('should get current order by user with token', async () => {
    const response = await request
      .get(`/api/orders/users/${testUserId}/current`)
      .set('Authorization', `Bearer ${testToken}`);

    expect(response.status).toBe(200);
    expect(response.body.user_id).toEqual(testUserId);
    expect(response.body.status).toEqual('active');
  });

  it('should update order status with token', async () => {
    const response = await request
      .put(`/api/orders/${testOrderId}/status`)
      .set('Authorization', `Bearer ${testToken}`)
      .send({
        status: 'completed'
      });

    expect(response.status).toBe(200);
    expect(response.body.status).toEqual('completed');
  });

  it('should get completed orders by user with token', async () => {
    const response = await request
      .get(`/api/orders/users/${testUserId}/completed`)
      .set('Authorization', `Bearer ${testToken}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTrue();
    expect(response.body[0].status).toEqual('completed');
  });

  it('should get list of orders with token', async () => {
    const response = await request
      .get('/api/orders')
      .set('Authorization', `Bearer ${testToken}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTrue();
  });

  it('should fail to create order without token', async () => {
    const response = await request.post('/api/orders').send({
      user_id: testUserId,
      status: 'active'
    });

    expect(response.status).toBe(401);
  });

  afterAll(async () => {
    // Cleanup
    await request
      .delete(`/api/orders/${testOrderId}`)
      .set('Authorization', `Bearer ${testToken}`);
    
    await request
      .delete(`/api/products/${testProductId}`)
      .set('Authorization', `Bearer ${testToken}`);
  });
});