const BASE = process.env.NOTIFICACIONES_URL ?? 'http://localhost:4002';

async function pedir(ruta, cuerpo) {
  const respuesta = await fetch(`${BASE}${ruta}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-servicio-token': process.env.TOKEN_INTERNO ?? ''
    },
    body: JSON.stringify(cuerpo),
    signal: AbortSignal.timeout(3000)
  });

  if (!respuesta.ok) {
    throw new Error(`notificaciones respondió ${respuesta.status}`);
  }
  return respuesta.json();
}

export function enviarConfirmacionVenta(destinatario, venta, pago) {
  return pedir('/notificaciones/email-venta', { destinatario, venta, pago });
}