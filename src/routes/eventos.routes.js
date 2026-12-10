import { Router } from 'express';
import * as eventosController from '../controllers/eventos.controller.js';
import { autenticar, permitirRoles } from '../middlewares/auth.js';

export const eventosRouter = Router();

// Lectura pública
eventosRouter.get('/', eventosController.index);
eventosRouter.get('/:id', eventosController.show);

// Gestión de eventos: solo ADMIN autenticado
eventosRouter.post('/', autenticar, permitirRoles('ADMIN'), eventosController.create);
eventosRouter.put('/:id', autenticar, permitirRoles('ADMIN'), eventosController.update);
eventosRouter.delete('/:id', autenticar, permitirRoles('ADMIN'), eventosController.destroy);