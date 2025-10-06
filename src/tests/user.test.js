const request = require('supertest');
const app = require('../app');
const User = require('../models/userModel');

describe('User Management Tests', () => {
    afterAll(async () => {
        await User.deleteMany();
    });

    test('Register user', async () => {
        const response = await request(app)
            .post('/api/users/register')
            .send({ name: 'John Doe', email: 'john@example.com', password: 'password123' });
        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('userId');
    });

    test('Login user', async () => {
        const response = await request(app)
            .post('/api/users/login')
            .send({ email: 'john@example.com', password: 'password123' });
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('token');
    });
});