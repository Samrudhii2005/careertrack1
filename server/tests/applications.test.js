require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const Application = require('../src/models/Application');

const validApplication = {
  company: 'Acme Corp',
  role: 'Frontend Intern',
  jobType: 'Internship',
  location: 'Pune',
  applicationDate: '2026-12-01',
  jobUrl: 'https://example.com/jobs/1',
};

const create = (overrides = {}) =>
  request(app).post('/api/applications').send({ ...validApplication, ...overrides });

beforeAll(async () => {
  const uri = process.env.MONGO_URI_TEST;
  if (!uri || !uri.includes('test')) {
    throw new Error(`Set MONGO_URI_TEST in server/.env to a database whose name contains 'test'`);
  }
  await mongoose.connect(uri);
});

beforeEach(async () => {
  await Application.deleteMany({});
});

afterAll(async () => {
  await Application.deleteMany({});
  await mongoose.connection.close();
});

describe('POST /api/applications', () => {
  it('creates an application and saves it in MongoDB', async () => {
    const res = await create();
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('Applied');

    const saved = await Application.findById(res.body.data._id);
    expect(saved.company).toBe('Acme Corp');
  });

  it('returns 400 with field errors when required fields are missing', async () => {
    const res = await request(app).post('/api/applications').send({});
    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Validation failed');
    expect(res.body.errors).toHaveLength(6);
  });

  it('rejects an invalid status', async () => {
    const res = await create({ status: 'Maybe' });
    expect(res.status).toBe(400);
    expect(res.body.errors.some((e) => e.field === 'status')).toBe(true);
  });

  it('rejects an invalid job URL', async () => {
    const res = await create({ jobUrl: 'google.com' });
    expect(res.status).toBe(400);
    expect(res.body.errors.some((e) => e.field === 'jobUrl')).toBe(true);
  });

  it('returns 400 for malformed JSON', async () => {
    const res = await request(app)
      .post('/api/applications')
      .set('Content-Type', 'application/json')
      .send('{bad json');
    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Invalid JSON in request body');
  });
});

describe('GET /api/applications', () => {
  beforeEach(async () => {
    await create({ company: 'Google', role: 'SWE Intern', applicationDate: '2026-01-01' });
    await create({ company: 'Zoho', role: 'Backend Developer', status: 'Interview', applicationDate: '2026-03-01' });
  });

  it('returns all applications', async () => {
    const res = await request(app).get('/api/applications');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(2);
  });

  it('searches by company', async () => {
    const res = await request(app).get('/api/applications?search=goo');
    expect(res.body.count).toBe(1);
    expect(res.body.data[0].company).toBe('Google');
  });

  it('searches by role', async () => {
    const res = await request(app).get('/api/applications?search=backend');
    expect(res.body.count).toBe(1);
    expect(res.body.data[0].company).toBe('Zoho');
  });

  it('filters by status', async () => {
    const res = await request(app).get('/api/applications?status=Interview');
    expect(res.body.count).toBe(1);
    expect(res.body.data[0].status).toBe('Interview');
  });

  it('sorts by application date', async () => {
    const oldest = await request(app).get('/api/applications?sort=oldest');
    const newest = await request(app).get('/api/applications?sort=newest');
    expect(oldest.body.data[0].company).toBe('Google');
    expect(newest.body.data[0].company).toBe('Zoho');
  });

  it('rejects an invalid status filter', async () => {
    const res = await request(app).get('/api/applications?status=Maybe');
    expect(res.status).toBe(400);
  });

  it('does not crash on special characters in search', async () => {
    const res = await request(app).get('/api/applications?search=c%2B%2B');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(0);
  });
});

describe('GET /api/applications/:id', () => {
  it('returns one application', async () => {
    const created = await create();
    const res = await request(app).get(`/api/applications/${created.body.data._id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.company).toBe('Acme Corp');
  });

  it('returns 400 for a malformed id', async () => {
    const res = await request(app).get('/api/applications/abc');
    expect(res.status).toBe(400);
  });

  it('returns 404 for an id that does not exist', async () => {
    const res = await request(app).get('/api/applications/64b7f0f0f0f0f0f0f0f0f0f0');
    expect(res.status).toBe(404);
  });

  it('does not treat /stats as an id', async () => {
    const res = await request(app).get('/api/applications/stats');
    expect(res.status).toBe(200);
  });
});

describe('PUT /api/applications/:id', () => {
  it('updates an application', async () => {
    const created = await create();
    const id = created.body.data._id;
    const res = await request(app)
      .put(`/api/applications/${id}`)
      .send({ ...validApplication, status: 'Selected' });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('Selected');

    const saved = await Application.findById(id);
    expect(saved.status).toBe('Selected');
  });

  it('returns 404 when the application does not exist', async () => {
    const res = await request(app)
      .put('/api/applications/64b7f0f0f0f0f0f0f0f0f0f0')
      .send(validApplication);
    expect(res.status).toBe(404);
  });

  it('returns 400 for invalid data', async () => {
    const created = await create();
    const res = await request(app)
      .put(`/api/applications/${created.body.data._id}`)
      .send({ ...validApplication, company: '' });
    expect(res.status).toBe(400);
  });
});

describe('DELETE /api/applications/:id', () => {
  it('deletes an application, then returns 404 the second time', async () => {
    const created = await create();
    const id = created.body.data._id;

    const first = await request(app).delete(`/api/applications/${id}`);
    expect(first.status).toBe(200);
    expect(await Application.findById(id)).toBeNull();

    const second = await request(app).delete(`/api/applications/${id}`);
    expect(second.status).toBe(404);
  });
});

describe('GET /api/applications/stats', () => {
  it('counts applications by status from the database', async () => {
    await create({ status: 'Applied' });
    await create({ status: 'Interview' });
    await create({ status: 'Selected' });

    const res = await request(app).get('/api/applications/stats');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({ total: 3, applied: 1, interview: 1, selected: 1, rejected: 0 });
  });
});