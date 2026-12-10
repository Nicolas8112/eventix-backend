import * as ventasService from '../services/ventas.service.js';

export async function index(req, res, next) {
  try {
    const ventas = await ventasService.listarVentas(req.usuario);
    res.json(ventas);
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const { comprador_nombre, comprador_correo, idboleteria, idtipo_boleto } = req.body;
    if (!comprador_nombre || !comprador_correo || !idboleteria || !idtipo_boleto) {
      return res.status(400).json({
        error: 'comprador_nombre, comprador_correo, idboleteria e idtipo_boleto son obligatorios'
      });
    }

    const { usuarioId: _ignorado, ...datosVenta } = req.body;
    const resultado = await ventasService.crearVenta({
      ...datosVenta,
      usuarioId: req.usuario.id
    });
    res.status(201).json(resultado);
  } catch (err) {
    next(err);
  }
}