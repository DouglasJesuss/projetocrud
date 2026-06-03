const request = require('supertest');
const app = require('../../app');

describe('Health API', () => {

  test('deve retornar API online', async () => {

    const response = await request(app)
      .get('/api/health');

    expect(response.statusCode).toBe(200);

  });

});