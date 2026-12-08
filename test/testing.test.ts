import supertest from 'supertest';
import { describe, expect, test, vi } from 'vitest';
import app from '../src/app.js';
import { adminUser } from './helpers.js';

const api = supertest(app);

describe('testing routes', () => {
    test('POST /api/testing/admin creates a user that can sign in as admin', async () => {
        const created = await api.post('/api/testing/admin').send(adminUser).expect(201);
        expect(created.body).toMatchObject({ name: adminUser.name, email: adminUser.email, role: ['admin'] });
        expect(created.body.token).toEqual(expect.any(String));

        const { email, password } = adminUser;
        const signin = await api.post('/api/auth/signinadmin').send({ email, password }).expect(200);
        expect(signin.body.role).toEqual(['admin']);
    });

    test('POST /api/testing/admin rejects a duplicated email and a short password', async () => {
        await api.post('/api/testing/admin').send(adminUser).expect(409);
        await api
            .post('/api/testing/admin')
            .send({ ...adminUser, email: 'other@test.com', password: '1234' })
            .expect(400);
    });

    test('POST /api/testing/reset removes the users', async () => {
        await api.post('/api/testing/reset').expect(204);
        const { email, password } = adminUser;
        await api.post('/api/auth/signinadmin').send({ email, password }).expect(401);
    });
});

describe('cloudinary in the test environment', () => {
    test('does not upload anything and returns an image the browser can render', async () => {
        const actual = await vi.importActual<typeof import('../src/libs/cloudinary.js')>('../src/libs/cloudinary.js');
        const result = await actual.uploadImage('/does/not/exist.png');
        expect(result.secure_url).toMatch(/^data:image\/png;base64,/);
        expect(result.public_id).toMatch(/^LSEC\/test-/);
        await expect(actual.deleteImage(result.public_id)).resolves.toEqual({ result: 'ok' });
    });
});
