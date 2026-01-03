import { UserStore, User } from '../../models/user';

const store = new UserStore();

describe('User Model', () => {
  beforeAll(async () => {
    // Clean up before tests
    const users = await store.index();
    for (const user of users) {
      if (user.username.startsWith('testuser')) {
        await store.delete(user.id as number);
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

  it('should have an authenticate method', () => {
    expect(store.authenticate).toBeDefined();
  });

  it('should have a delete method', () => {
    expect(store.delete).toBeDefined();
  });

  it('create method should add a user', async () => {
    const user: Omit<User, 'id'> = {
      username: 'testuser1',
      first_name: 'Test',
      last_name: 'User',
      password_digest: 'password123'
    };

    const result = await store.create(user);
    expect(result.username).toEqual('testuser1');
    expect(result.first_name).toEqual('Test');
    expect(result.last_name).toEqual('User');
    expect(result.id).toBeDefined();
  });

  it('index method should return a list of users', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].username).toBeDefined();
  });

  it('show method should return the correct user', async () => {
    // First get a user
    const users = await store.index();
    const testUser = users.find(u => u.username === 'testuser1');
    
    if (testUser && testUser.id) {
      const result = await store.show(testUser.id);
      expect(result.username).toEqual('testuser1');
      expect(result.first_name).toEqual('Test');
    }
  });

  it('authenticate method should return user with valid credentials', async () => {
    const result = await store.authenticate('testuser1', 'password123');
    expect(result).not.toBeNull();
    expect(result?.username).toEqual('testuser1');
  });

  it('authenticate method should return null with invalid credentials', async () => {
    const result = await store.authenticate('testuser1', 'wrongpassword');
    expect(result).toBeNull();
  });

  it('delete method should remove the user', async () => {
    const users = await store.index();
    const testUser = users.find(u => u.username === 'testuser1');
    
    if (testUser && testUser.id) {
      const result = await store.delete(testUser.id);
      expect(result.username).toEqual('testuser1');
      
      // Verify deletion
      const deletedUser = await store.show(testUser.id).catch(e => null);
      expect(deletedUser).toBeUndefined();
    }
  });
});