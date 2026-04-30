import { Router } from 'express';
import { consultarEstado } from './driver.controller.js';

const router = Router();

router.get('/estado', consultarEstado);

export default router;