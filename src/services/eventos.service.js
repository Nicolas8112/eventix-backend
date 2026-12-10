import { prisma } from '../db.js';

export async function listarEventos() {
  return prisma.evento.findMany({
    orderBy: { idevento: 'asc' },
    include: { boleterias: true }
  });
}

export async function obtenerEventoPorId(idevento) {
  return prisma.evento.findUnique({
    where: { idevento: Number(idevento) },
    include: { boleterias: true }
  });
}

export async function crearEvento(data) {
  return prisma.evento.create({
    data: {
      nombre: data.nombre,
      fecha: new Date(data.fecha),
      lugar: data.lugar ?? null,
      descripcion: data.descripcion ?? null
    }
  });
}

export async function actualizarEvento(id, data) {
  const idNum = Number(id);
  const existe = await prisma.evento.findUnique({
    where: { idevento: idNum }
  });
  if (!existe) {
    const err = new Error('Evento no encontrado');
    err.status = 404;
    throw err;
  }

  return prisma.evento.update({
    where: { idevento: idNum },
    data: {
      ...(data.nombre !== undefined && { nombre: data.nombre }),
      ...(data.fecha !== undefined && { fecha: new Date(data.fecha) }),
      ...(data.lugar !== undefined && { lugar: data.lugar }),
      ...(data.descripcion !== undefined && { descripcion: data.descripcion })
    }
  });
}

export async function eliminarEvento(id) {
  const idNum = Number(id);
  const existe = await prisma.evento.findUnique({
    where: { idevento: idNum }
  });
  if (!existe) {
    const err = new Error('Evento no encontrado');
    err.status = 404;
    throw err;
  }

  return prisma.evento.delete({
    where: { idevento: idNum }
  });
}