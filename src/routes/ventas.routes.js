import { Router } from 'express';
import * as ventasController from '../controllers/ventas.controller.js';
import { autenticar } from '../middlewares/auth.js';

export const ventasRouter = Router();

ventasRouter.use(autenticar);

ventasRouter.get('/', ventasController.index);
ventasRouter.post('/', ventasController.create);