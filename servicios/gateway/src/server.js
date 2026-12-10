import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import { createProxyMiddleware } from 'http-proxy-middleware';

const CORE = process.env.CORE_URL ?? 'http://localhost:4001';

const app = express();
app.use(morgan('dev'));

const haciaCore = createProxyMiddleware({
  target: CORE,
  changeOrigin: true,
  pathFilter: [
    '/api',
    '/eventos',
    '/ventas',
    '/health',
    '/socket.io',
    '/styles.css',
    '/cliente.html',
    '/admin.html',
  ],
  ws: true,
});

app.use(haciaCore);

app.get('/', (req, res) => {
  res.json({ gateway: 'EventiX', reenvia_a: CORE });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada en el gateway' });
});

const PUERTO = process.env.PORT ?? 4000;
const servidor = app.listen(PUERTO, (error) => {
  if (error) throw error;
  console.log(`Gateway en http://localhost:${PUERTO} -> core en ${CORE}`);
});

servidor.on('upgrade', haciaCore.upgrade);