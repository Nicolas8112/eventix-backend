import nodemailer from 'nodemailer';

const transporte = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

export async function enviarConfirmacionVenta(destinatario, venta, pago) {
  const info = await transporte.sendMail({
    from: '"EventiX" <notificaciones@eventix.co>',
    to: destinatario,
    subject: `Confirmación de compra #${venta.idventa_boleto} — EventiX`,
    html: `
      <h2>¡Compra confirmada #${venta.idventa_boleto}!</h2>
      <p><strong>Comprador:</strong> ${venta.comprador_nombre}</p>
      <p><strong>Cantidad de boletos:</strong> ${venta.cantidad}</p>
      <p><strong>Método de pago:</strong> ${pago?.metodo_pago ?? 'Tarjeta de Crédito'}</p>
      <p><strong>Total pagado:</strong> $${pago?.monto_total ?? ''}</p>
    `
  });

  const vistaPrevia = nodemailer.getTestMessageUrl(info);
  if (vistaPrevia) {
    console.log('Vista previa Ethereal:', vistaPrevia);
  }
  return info;
}