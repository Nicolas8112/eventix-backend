import { prisma } from '../db.js';
import { notificarAdmins, notificarUsuario } from '../tiemporeal.js';
import { enviarConfirmacionVenta } from '../clientes/notificaciones.cliente.js';

export async function listarVentas(usuario) {
  const where = usuario?.rol === 'ADMIN' ? {} : { usuarioId: usuario.id };

  return prisma.venta_Boleto.findMany({
    where,
    include: {
      usuario: {
        select: { id: true, nombre: true, email: true, rol: true }
      },
      boleteria: { include: { evento: true } },
      tipoBoleto: true,
      pago: true
    }
  });
}

export async function crearVenta({
  comprador_nombre,
  comprador_correo,
  cantidad = 1,
  usuarioId = null,
  idboleteria,
  idtipo_boleto,
  metodo_pago = 'Tarjeta de Crédito'
}) {
  const resultado = await prisma.$transaction(async (tx) => {
    const tipo = await tx.tipo_Boleto.findUnique({
      where: { idtipo_boleto: Number(idtipo_boleto) }
    });

    if (!tipo) {
      const err = new Error('Tipo de boleto no encontrado');
      err.status = 404;
      throw err;
    }

    if (tipo.estado !== 'Disponible' || tipo.stock < Number(cantidad)) {
      const err = new Error('Boletería agotada o sin stock suficiente');
      err.status = 409;
      throw err;
    }

    const nuevoStock = tipo.stock - Number(cantidad);
    await tx.tipo_Boleto.update({
      where: { idtipo_boleto: tipo.idtipo_boleto },
      data: {
        stock: nuevoStock,
        estado: nuevoStock === 0 ? 'Agotado' : 'Disponible'
      }
    });

    const venta = await tx.venta_Boleto.create({
      data: {
        comprador_nombre,
        comprador_correo,
        cantidad: Number(cantidad),
        usuarioId: usuarioId ? Number(usuarioId) : null,
        idboleteria: Number(idboleteria),
        idtipo_boleto: Number(tipo.idtipo_boleto)
      }
    });

    const montoTotal = Number(tipo.precio) * Number(cantidad);

    const pago = await tx.pago.create({
      data: {
        metodo_pago,
        monto_total: montoTotal,
        boletos_adquiridos: Number(cantidad),
        idventa_boleto: venta.idventa_boleto
      }
    });

    return { venta, pago };
  });

  const { venta, pago } = resultado;

  if (venta.usuarioId) {
    notificarUsuario(venta.usuarioId, 'venta:confirmada', {
      idventa_boleto: venta.idventa_boleto,
      cantidad: venta.cantidad,
      monto_total: pago.monto_total,
      idboleteria: venta.idboleteria
    });
  }

  notificarAdmins('venta:nueva', {
    idventa_boleto: venta.idventa_boleto,
    usuarioId: venta.usuarioId,
    cantidad: venta.cantidad,
    monto_total: pago.monto_total,
    idboleteria: venta.idboleteria
  });

  const correoDestino = venta.comprador_correo || 'cliente@eventix.co';
  enviarConfirmacionVenta(correoDestino, venta, pago).catch((err) => {
    console.error('No se pudo enviar correo de confirmación:', err.message || err.code);
  });

  return resultado;
}