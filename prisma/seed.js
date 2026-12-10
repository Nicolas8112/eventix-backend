import bcrypt from 'bcrypt';
import { prisma } from '../src/db.js';

async function main() {
  const hashAdmin = await bcrypt.hash('Admin123!', 10);
  const hashCliente = await bcrypt.hash('Cliente123!', 10);

  await prisma.usuario.upsert({
    where: { email: 'admin@eventix.co' },
    update: { passwordHash: hashAdmin },
    create: {
      nombre: 'Admin Eventix',
      email: 'admin@eventix.co',
      passwordHash: hashAdmin,
      rol: 'ADMIN'
    }
  });

  await prisma.usuario.upsert({
    where: { email: 'cliente@eventix.co' },
    update: { passwordHash: hashCliente },
    create: {
      nombre: 'Cliente Prueba',
      email: 'cliente@eventix.co',
      passwordHash: hashCliente,
      rol: 'CLIENTE'
    }
  });

  const tiposBoleto = [
    { idtipo_boleto: 1, nombre_tipo_boleto: 'General', precio: 50.0, stock: 100, estado: 'Disponible' },
    { idtipo_boleto: 2, nombre_tipo_boleto: 'VIP', precio: 120.0, stock: 40, estado: 'Disponible' },
    { idtipo_boleto: 3, nombre_tipo_boleto: 'Platino', precio: 200.0, stock: 20, estado: 'Disponible' }
  ];

  for (const t of tiposBoleto) {
    await prisma.tipo_Boleto.upsert({
      where: { idtipo_boleto: t.idtipo_boleto },
      update: {
        nombre_tipo_boleto: t.nombre_tipo_boleto,
        precio: t.precio,
        stock: t.stock,
        estado: t.estado
      },
      create: t
    });
  }

  const evento1 = await prisma.evento.findUnique({ where: { idevento: 1 } });
  if (!evento1) {
    await prisma.evento.create({
      data: {
        nombre: 'Festival de Rock',
        fecha: new Date('2026-12-15'),
        lugar: 'Movistar Arena',
        descripcion: 'Evento de prueba en Eventix'
      }
    });
  }

  const boleteria1 = await prisma.boleteria.findUnique({ where: { idboleteria: 1 } });
  if (!boleteria1) {
    await prisma.boleteria.create({
      data: {
        web: 'www.eventix.co/rock',
        idevento: 1
      }
    });
  }

  console.log('Seed completado: usuarios con bcrypt, tipos de boleto y boletería inicial listos');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());