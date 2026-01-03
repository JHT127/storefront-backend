import client from '../utils/database';

export type Order = {
  id?: number;
  user_id: number;
  status: string;
  created_at?: Date;
  updated_at?: Date;
};

export type OrderProduct = {
  id?: number;
  order_id: number;
  product_id: number;
  quantity: number;
  created_at?: Date;
  updated_at?: Date;
};

export type OrderWithProducts = Order & {
  products?: Array<{
    product_id: number;
    quantity: number;
    name: string;
    price: number;
  }>;
};

export class OrderStore {
  async index(): Promise<Order[]> {
    try {
      const sql = 'SELECT * FROM orders';
      const result = await client.query(sql);
      return result.rows;
    } catch (error) {
      throw new Error(`Could not get orders. Error: ${error}`);
    }
  }

  async show(id: number): Promise<OrderWithProducts> {
    try {
      const orderSql = 'SELECT * FROM orders WHERE id=($1)';
      const orderResult = await client.query(orderSql, [id]);
      
      const productsSql = `
        SELECT op.product_id, op.quantity, p.name, p.price
        FROM order_products op
        JOIN products p ON op.product_id = p.id
        WHERE op.order_id=($1)
      `;
      const productsResult = await client.query(productsSql, [id]);
      const products = productsResult.rows.map((r: any) => ({
        ...r,
        price: r.price !== undefined ? parseFloat(r.price) : r.price
      }));

      return {
        ...orderResult.rows[0],
        products
      };
    } catch (error) {
      throw new Error(`Could not find order ${id}. Error: ${error}`);
    }
  }

  async create(order: Order): Promise<Order> {
    try {
      const sql = 'INSERT INTO orders (user_id, status) VALUES($1, $2) RETURNING *';
      const result = await client.query(sql, [order.user_id, order.status]);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Could not create new order. Error: ${error}`);
    }
  }

  async addProduct(orderId: number, productId: number, quantity: number): Promise<OrderProduct> {
    try {
      const sql = 'INSERT INTO order_products (order_id, product_id, quantity) VALUES($1, $2, $3) RETURNING *';
      const result = await client.query(sql, [orderId, productId, quantity]);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Could not add product ${productId} to order ${orderId}. Error: ${error}`);
    }
  }

  async currentOrderByUser(userId: number): Promise<OrderWithProducts> {
    try {
      const orderSql = "SELECT * FROM orders WHERE user_id=($1) AND status='active' ORDER BY created_at DESC LIMIT 1";
      const orderResult = await client.query(orderSql, [userId]);
      
      if (!orderResult.rows[0]) {
        throw new Error(`No active order found for user ${userId}`);
      }
      
      const orderId = orderResult.rows[0].id;
      const productsSql = `
        SELECT op.product_id, op.quantity, p.name, p.price
        FROM order_products op
        JOIN products p ON op.product_id = p.id
        WHERE op.order_id=($1)
      `;
      const productsResult = await client.query(productsSql, [orderId]);
      const products = productsResult.rows.map((r: any) => ({
        ...r,
        price: r.price !== undefined ? parseFloat(r.price) : r.price
      }));

      return {
        ...orderResult.rows[0],
        products
      };
    } catch (error) {
      throw new Error(`Could not get current order for user ${userId}. Error: ${error}`);
    }
  }

  async completedOrdersByUser(userId: number): Promise<Order[]> {
    try {
      const sql = "SELECT * FROM orders WHERE user_id=($1) AND status='completed' ORDER BY created_at DESC";
      const result = await client.query(sql, [userId]);
      return result.rows;
    } catch (error) {
      throw new Error(`Could not get completed orders for user ${userId}. Error: ${error}`);
    }
  }

  async updateStatus(orderId: number, status: string): Promise<Order> {
    try {
      const sql = 'UPDATE orders SET status=($1), updated_at=NOW() WHERE id=($2) RETURNING *';
      const result = await client.query(sql, [status, orderId]);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Could not update order ${orderId} status. Error: ${error}`);
    }
  }

  async delete(id: number): Promise<Order> {
    try {
      const sql = 'DELETE FROM orders WHERE id=($1) RETURNING *';
      const result = await client.query(sql, [id]);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Could not delete order ${id}. Error: ${error}`);
    }
  }
}