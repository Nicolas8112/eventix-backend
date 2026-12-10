import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../db.js';

export async function registrar({ nombre, email, password }) {
  const existe = await prisma.usuario.findUnique({ where: { email } });
  if (existe) {
    const err = new Error('Ya existe una cuenta con ese email');
    err.status = 409;
    throw err;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  return prisma.usuario.create({
    data: {
      nombre,
      email,
      passwordHash,
      rol: 'CLIENTE'
    },
    select: {
      id: true,
      nombre: true,
      email: true,
      rol: true
    }
  });
}

export async function login({ email, password }) {
  const usuario = await prisma.usuario.findUnique({ where: { email } });
  const credencialesMalas = new Error('Credenciales inválidas');
  credencialesMalas.status = 401;

  if (!usuario) {
    throw credencialesMalas;
  }

  const coincide = await bcrypt.compare(password, usuario.passwordHash);
  if (!coincide) {
    throw credencialesMalas;
  }

  const token = jwt.sign(
    { sub: usuario.id, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRA ?? '4h' }
  );

  return {
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol
    }
  };
}