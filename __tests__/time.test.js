const request = require('supertest');
const app = require('../app');

describe('GET /time', () => {
  test('should return unix time as number', async () => {
    const response = await request(app).get('/time');

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('time');
    expect(Number.isInteger(response.body.time)).toBe(true);
    expect(response.body.time).toBeGreaterThan(0);
  });
});
