import express from 'express';
import morgan from 'morgan';
import { authRouter } from './routes/auth.routes.js';
import { eventosRouter } from './routes/eventos.routes.js';
import { ventasRouter } from './routes/ventas.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';

export const app = express();

app.use(morgan('dev'));
app.use(express.json());
app.use(express.static('public'));

app.use('/api/auth', authRouter);
app.use('/eventos', eventosRouter);
app.use('/ventas', ventasRouter);

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'eventix-core' });
});

app.use(errorHandler);