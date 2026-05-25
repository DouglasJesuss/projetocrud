const request = require('supertest');
const app = require('../../app');

describe('Task API', () => {

  test('deve listar tarefas', async () => {

    const response = await request(app)
      .get('/api/tasks');

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);

  });

  test('deve criar tarefa com sucesso', async () => {

    const response = await request(app)
      .post('/api/tasks')
      .send({
        title: 'Nova Task'
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.title).toBe('Nova Task');

  });

  test('não deve criar task sem título', async () => {

    const response = await request(app)
      .post('/api/tasks')
      .send({
        title: ''
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.field).toBe('title');

  });

});