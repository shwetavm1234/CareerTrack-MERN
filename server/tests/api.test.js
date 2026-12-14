import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import { connectDB } from '../src/config/db.js';

const uri = process.env.TEST_MONGODB_URI;
let tokenA, tokenB, appId;

before(async () => {
  if (!uri) throw new Error('Set TEST_MONGODB_URI to run integration tests.');
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret-at-least-32-characters-long';
  await connectDB(uri);
  await mongoose.connection.dropDatabase();
});
after(async () => { await mongoose.disconnect(); });

test('register, login and isolate each user application data', async () => {
  const a = await request(app).post('/api/auth/register').send({ name: 'Test User A', email: 'a@example.com', password: 'password123' });
  assert.equal(a.status, 201);
  tokenA = a.body.token;

  const b = await request(app).post('/api/auth/register').send({ name: 'Test User B', email: 'b@example.com', password: 'password123' });
  assert.equal(b.status, 201);
  tokenB = b.body.token;

  const created = await request(app).post('/api/applications').set('Authorization', `Bearer ${tokenA}`)
    .send({ company: 'Example Co', position: 'Developer Intern', status: 'Applied' });
  assert.equal(created.status, 201);
  appId = created.body.application._id;

  const own = await request(app).get('/api/applications').set('Authorization', `Bearer ${tokenA}`);
  assert.equal(own.body.applications.length, 1);

  const other = await request(app).get('/api/applications').set('Authorization', `Bearer ${tokenB}`);
  assert.equal(other.body.applications.length, 0);

  const forbidden = await request(app).get(`/api/applications/${appId}`).set('Authorization', `Bearer ${tokenB}`);
  assert.equal(forbidden.status, 404);
});

test('reject invalid application data and update status', async () => {
  const invalid = await request(app).post('/api/applications').set('Authorization', `Bearer ${tokenA}`)
    .send({ company: '', position: '' });
  assert.equal(invalid.status, 400);

  const updated = await request(app).put(`/api/applications/${appId}`).set('Authorization', `Bearer ${tokenA}`)
    .send({ status: 'Interview' });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.application.status, 'Interview');
});
