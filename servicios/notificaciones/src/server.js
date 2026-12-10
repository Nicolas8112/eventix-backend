import 'dotenv/config';
import express from 'express';
import { enviarConfirmacionVenta } from './email.service.js';

const app = express();
app.use(express.json());

// Salud pública sin token
app.get('/salud', (req, res) => {
  res.json({ servicio: 'notificaciones', ok: true });
});

// Validación del secreto interno entre servicios
app.use((req, res, next) => {
  if (req.headers['x-servicio-token'] !== process.env.TOKEN_INTERNO) {
    return res.status(401).json({ error: 'Servicio no autorizado' });
  }
  next();
});

// Responde 202 Accepted y envía el correo en segundo plano con .catch()
app.post('/notificaciones/email-venta', (req, res) => {
  const { destinatario, venta, pago } = req.body ?? {};
  if (!destinatario || !venta) {
    return res.status(400).json({ error: 'destinatario y venta son obligatorios' });
  }

  res.status(202).json({ aceptado: true });

  enviarConfirmacionVenta(destinatario, venta, pago).catch((err) => {
    console.error('Error enviando correo en notificaciones:', err.message || err.code);
  });
});

const PUERTO = process.env.PORT || 4002;
app.listen(PUERTO, (error) => {
  if (error) throw error;
  console.log(`Microservicio de notificaciones en http://localhost:${PUERTO}`);
});