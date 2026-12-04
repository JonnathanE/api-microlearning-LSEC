import { randomUUID } from 'node:crypto';
import { v2 as cloudinary } from 'cloudinary';
import env from '../config/env.js';

cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
});

// 1x1 transparent PNG, so the frontend can render the image without network access
const TEST_IMAGE_URL =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

// with NODE_ENV=test (the frontend e2e tests) nothing is sent to Cloudinary
const fakeUploader = {
    upload: async () => ({ secure_url: TEST_IMAGE_URL, public_id: `LSEC/test-${randomUUID()}` }),
    destroy: async () => ({ result: 'ok' }),
};

const uploader = env.NODE_ENV === 'test' ? fakeUploader : cloudinary.uploader;

export const uploadImage = (filePath: string) => uploader.upload(filePath, { folder: 'LSEC' });

export const deleteImage = (id: string) => uploader.destroy(id);
