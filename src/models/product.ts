import client from '../utils/database';

export type Product = {
  id?: number;
  name: string;
  price: number;
  category?: string;
  description?: string;
  created_at?: Date;
  updated_at?: Date;
};

export class ProductStore {
  async index(): Promise<Product[]> {
    try {
      const sql = 'SELECT * FROM products';
      const result = await client.query(sql);
      return result.rows.map((r: any) => ({
        ...r,
        price: r.price !== undefined ? parseFloat(r.price) : r.price
      }));
    } catch (error) {
      throw new Error(`Could not get products. Error: ${error}`);
    }
  }

  async show(id: number): Promise<Product> {
    try {
      const sql = 'SELECT * FROM products WHERE id=($1)';
      const result = await client.query(sql, [id]);
      const r = result.rows[0];
      return r ? { ...r, price: r.price !== undefined ? parseFloat(r.price) : r.price } : r;
    } catch (error) {
      throw new Error(`Could not find product ${id}. Error: ${error}`);
    }
  }

  async create(product: Product): Promise<Product> {
    try {
      const sql = 'INSERT INTO products (name, price, category, description) VALUES($1, $2, $3, $4) RETURNING *';
      const result = await client.query(sql, [
        product.name,
        product.price,
        product.category,
        product.description
      ]);
      const r = result.rows[0];
      return { ...r, price: r.price !== undefined ? parseFloat(r.price) : r.price };
    } catch (error) {
      throw new Error(`Could not add new product ${product.name}. Error: ${error}`);
    }
  }

  async update(id: number, product: Partial<Product>): Promise<Product> {
    try {
      const updates: string[] = [];
      const values: any[] = [];
      let paramCount = 1;

      if (product.name) {
        updates.push(`name = $${paramCount}`);
        values.push(product.name);
        paramCount++;
      }
      if (product.price) {
        updates.push(`price = $${paramCount}`);
        values.push(product.price);
        paramCount++;
      }
      if (product.category) {
        updates.push(`category = $${paramCount}`);
        values.push(product.category);
        paramCount++;
      }
      if (product.description) {
        updates.push(`description = $${paramCount}`);
        values.push(product.description);
        paramCount++;
      }

      updates.push(`updated_at = NOW()`);
      values.push(id);

      const sql = `UPDATE products SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`;
      const result = await client.query(sql, values);
      const r = result.rows[0];
      return r ? { ...r, price: r.price !== undefined ? parseFloat(r.price) : r.price } : r;
    } catch (error) {
      throw new Error(`Could not update product ${id}. Error: ${error}`);
    }
  }

  async delete(id: number): Promise<Product> {
    try {
      const sql = 'DELETE FROM products WHERE id=($1) RETURNING *';
      const result = await client.query(sql, [id]);
      const r = result.rows[0];
      return r ? { ...r, price: r.price !== undefined ? parseFloat(r.price) : r.price } : r;
    } catch (error) {
      throw new Error(`Could not delete product ${id}. Error: ${error}`);
    }
  }

  async productsByCategory(category: string): Promise<Product[]> {
    try {
      const sql = 'SELECT * FROM products WHERE category=($1)';
      const result = await client.query(sql, [category]);
      return result.rows.map((r: any) => ({
        ...r,
        price: r.price !== undefined ? parseFloat(r.price) : r.price
      }));
    } catch (error) {
      throw new Error(`Could not get products by category ${category}. Error: ${error}`);
    }
  }
}