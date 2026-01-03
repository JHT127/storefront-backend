import client from '../utils/database';
import bcrypt from 'bcrypt';

const { BCRYPT_PASSWORD, SALT_ROUNDS } = process.env;

export type User = {
  id?: number;
  username: string;
  first_name: string;
  last_name: string;
  password_digest: string;
  created_at?: Date;
  updated_at?: Date;
};

export class UserStore {
  async index(): Promise<User[]> {
    try {
      const sql = 'SELECT id, username, first_name, last_name, created_at FROM users';
      const result = await client.query(sql);
      return result.rows;
    } catch (error) {
      throw new Error(`Could not get users. Error: ${error}`);
    }
  }

  async show(id: number): Promise<User> {
    try {
      const sql = 'SELECT id, username, first_name, last_name, created_at FROM users WHERE id=($1)';
      const result = await client.query(sql, [id]);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Could not find user ${id}. Error: ${error}`);
    }
  }

  async create(user: Omit<User, 'id'>): Promise<User> {
    try {
      const sql = 'INSERT INTO users (username, first_name, last_name, password_digest) VALUES($1, $2, $3, $4) RETURNING id, username, first_name, last_name, created_at';
      const hash = bcrypt.hashSync(
        user.password_digest + BCRYPT_PASSWORD,
        parseInt(SALT_ROUNDS as string)
      );
      const result = await client.query(sql, [
        user.username,
        user.first_name,
        user.last_name,
        hash
      ]);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Could not add new user ${user.username}. Error: ${error}`);
    }
  }

  async authenticate(username: string, password: string): Promise<User | null> {
    try {
      const sql = 'SELECT * FROM users WHERE username=($1)';
      const result = await client.query(sql, [username]);
      
      if (result.rows.length) {
        const user = result.rows[0];
        if (bcrypt.compareSync(password + BCRYPT_PASSWORD, user.password_digest)) {
          return user;
        }
      }
      return null;
    } catch (error) {
      throw new Error(`Could not authenticate user ${username}. Error: ${error}`);
    }
  }

  async delete(id: number): Promise<User> {
    try {
      const sql = 'DELETE FROM users WHERE id=($1) RETURNING id, username, first_name, last_name';
      const result = await client.query(sql, [id]);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Could not delete user ${id}. Error: ${error}`);
    }
  }
}