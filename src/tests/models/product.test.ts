import { ProductStore, Product } from '../../models/product';

const store = new ProductStore();

describe('Product Model', () => {
  let testProductId: number;

  beforeAll(async () => {
    // Clean up test products
    const products = await store.index();
    for (const product of products) {
      if (product.name.startsWith('Test Product')) {
        await store.delete(product.id as number);
      }
    }
  });

  it('should have an index method', () => {
    expect(store.index).toBeDefined();
  });

  it('should have a show method', () => {
    expect(store.show).toBeDefined();
  });

  it('should have a create method', () => {
    expect(store.create).toBeDefined();
  });

  it('should have an update method', () => {
    expect(store.update).toBeDefined();
  });

  it('should have a delete method', () => {
    expect(store.delete).toBeDefined();
  });

  it('should have a productsByCategory method', () => {
    expect(store.productsByCategory).toBeDefined();
  });

  it('create method should add a product', async () => {
    const product: Product = {
      name: 'Test Product 1',
      price: 29.99,
      category: 'Electronics',
      description: 'A test product'
    };

    const result = await store.create(product);
    testProductId = result.id as number;
    
    expect(result.name).toEqual('Test Product 1');
    expect(result.price).toEqual(29.99);
    expect(result.category).toEqual('Electronics');
    expect(result.id).toBeDefined();
  });

  it('index method should return a list of products', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThan(0);
  });

  it('show method should return the correct product', async () => {
    const result = await store.show(testProductId);
    expect(result.name).toEqual('Test Product 1');
    expect(result.price).toEqual(29.99);
  });

  it('update method should update the product', async () => {
    const updates = {
      name: 'Updated Test Product',
      price: 39.99
    };

    const result = await store.update(testProductId, updates);
    expect(result.name).toEqual('Updated Test Product');
    expect(result.price).toEqual(39.99);
  });

  it('productsByCategory method should return products by category', async () => {
    // Create another product in same category
    await store.create({
      name: 'Test Product 2',
      price: 49.99,
      category: 'Electronics'
    });

    const result = await store.productsByCategory('Electronics');
    expect(result.length).toBeGreaterThan(1);
    expect(result[0].category).toEqual('Electronics');
  });

  it('delete method should remove the product', async () => {
    const result = await store.delete(testProductId);
    expect(result.name).toEqual('Updated Test Product');
  });
});