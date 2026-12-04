import express from 'express';
import { createAdmin, reset } from '../controllers/test.controller.js';
import validate from '../middlewares/validate.js';
import { signup } from '../schemas/auth.schema.js';

// only mounted with NODE_ENV=test (see app.ts)
const router = express.Router();

router.post('/reset', reset);
router.post('/admin', validate({ body: signup }), createAdmin);

export default router;
