import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';

let io;

export function iniciarTiempoReal(servidorHttp) {
  io = new Server(servidorHttp, {
    cors: { origin: '*' }
  });

  // Se ejecuta una sola vez al abrir la conexión (auth.token sin "Bearer")
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) {
      return next(new Error('Token requerido'));
    }

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      socket.usuario = {
        id: payload.sub ?? payload.id,
        rol: payload.rol
      };
      next();
    } catch {
      next(new Error('Token inválido o expirado'));
    }
  });

  io.on('connection', (socket) => {
    const { id, rol } = socket.usuario;
    console.log(`Socket conectado: usuario ${id} (${rol})`);

    socket.join(`usuario:${id}`);
    if (rol === 'ADMIN') {
      socket.join('admins');
    }

    socket.on('disconnect', () => {
      console.log(`Socket desconectado: usuario ${id}`);
    });
  });

  return io;
}

export function notificarUsuario(usuarioId, evento, datos) {
  if (io) {
    io.to(`usuario:${usuarioId}`).emit(evento, datos);
  }
}

export function notificarAdmins(evento, datos) {
  if (io) {
    io.to('admins').emit(evento, datos);
  }
}