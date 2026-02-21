// routes/uploadRoutes.ts
import express from 'express';
import { uploadResume } from './uploadResumeController.js';
import multer from 'multer';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload-resume', upload.single('resume'), uploadResume);

export default router;
