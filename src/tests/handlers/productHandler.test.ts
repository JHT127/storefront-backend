import supertest from 'supertest';
import app from '../../server';

const request = supertest(app);
let testToken: string;
let testProductId: number;

describe('Product Handler', () => {
  beforeAll(async () => {
    // Get authentication token first
    const userResponse = await request.post('/api/users').send({
      username: 'testproductuser',
      first_name: 'Product',
      last_name: 'Test',
      password: 'password123'
    });
    testToken = userResponse.body.token;
  });

  it('should create a new product with token', async () => {
    const response = await request
      .post('/api/products')
      .set('Authorization', `Bearer ${testToken}`)
      .send({
        name: 'Handler Test Product',
        price: 49.99,
        category: 'Electronics',
        description: 'A product created in handler test'
      });

    expect(response.status).toBe(200);
    expect(response.body.name).toEqual('Handler Test Product');
    expect(response.body.price).toEqual(49.99);
    
    testProductId = response.body.id;
  });

  it('should get list of products without token (public)', async () => {
    const response = await request.get('/api/products');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTrue();
    expect(response.body.length).toBeGreaterThan(0);
  });

  it('should get product by id without token (public)', async () => {
    const response = await request.get(`/api/products/${testProductId}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toEqual(testProductId);
    expect(response.body.name).toEqual('Handler Test Product');
  });

  it('should update product with token', async () => {
    const response = await request
      .put(`/api/products/${testProductId}`)
      .set('Authorization', `Bearer ${testToken}`)
      .send({
        name: 'Updated Handler Product',
        price: 59.99
      });

    expect(response.status).toBe(200);
    expect(response.body.name).toEqual('Updated Handler Product');
    expect(response.body.price).toEqual(59.99);
  });

  it('should get products by category without token (public)', async () => {
    const response = await request.get('/api/products/category/Electronics');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTrue();
    expect(response.body[0].category).toEqual('Electronics');
  });

  it('should delete product with token', async () => {
    const response = await request
      .delete(`/api/products/${testProductId}`)
      .set('Authorization', `Bearer ${testToken}`);

    expect(response.status).toBe(200);
    expect(response.body.name).toEqual('Updated Handler Product');
  });

  it('should fail to create product without token', async () => {
    const response = await request.post('/api/products').send({
      name: 'Unauthorized Product',
      price: 19.99,
      category: 'Test'
    });

    expect(response.status).toBe(401);
  });
});