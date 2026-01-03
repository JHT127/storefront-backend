import supertest from 'supertest';
import app from '../../server';

const request = supertest(app);
let testToken: string;
let testUserId: number;

describe('User Handler', () => {
  it('should create a new user', async () => {
    const response = await request.post('/api/users').send({
      username: 'testhandleruser',
      first_name: 'Handler',
      last_name: 'Test',
      password: 'password123'
    });

    expect(response.status).toBe(200);
    expect(response.body.user.username).toEqual('testhandleruser');
    expect(response.body.token).toBeDefined();
    
    testToken = response.body.token;
    testUserId = response.body.user.id;
  });

  it('should authenticate user', async () => {
    const response = await request.post('/api/users/authenticate').send({
      username: 'testhandleruser',
      password: 'password123'
    });

    expect(response.status).toBe(200);
    expect(response.body.user.username).toEqual('testhandleruser');
    expect(response.body.token).toBeDefined();
  });

  it('should fail authentication with wrong password', async () => {
    const response = await request.post('/api/users/authenticate').send({
      username: 'testhandleruser',
      password: 'wrongpassword'
    });

    expect(response.status).toBe(401);
  });

  it('should get list of users with token', async () => {
    const response = await request
      .get('/api/users')
      .set('Authorization', `Bearer ${testToken}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTrue();
  });

  it('should get user by id with token', async () => {
    const response = await request
      .get(`/api/users/${testUserId}`)
      .set('Authorization', `Bearer ${testToken}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toEqual(testUserId);
  });

  it('should delete user with token', async () => {
    const response = await request
      .delete(`/api/users/${testUserId}`)
      .set('Authorization', `Bearer ${testToken}`);

    expect(response.status).toBe(200);
    expect(response.body.username).toEqual('testhandleruser');
  });
});