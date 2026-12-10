import * as eventosService from '../services/eventos.service.js';

export async function index(req, res, next) {
  try {
    const eventos = await eventosService.listarEventos();
    res.json(eventos);
  } catch (err) {
    next(err);
  }
}

export async function show(req, res, next) {
  try {
    const evento = await eventosService.obtenerEventoPorId(req.params.id);
    if (!evento) {
      return res.status(404).json({ error: 'Evento no encontrado' });
    }
    res.json(evento);
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const { nombre, fecha } = req.body;
    if (!nombre || !fecha) {
      return res.status(400).json({ error: 'nombre y fecha son obligatorios' });
    }
    const creado = await eventosService.crearEvento(req.body);
    res.status(201).json(creado);
  } catch (err) {
    next(err);
  }
}

export async function update(req, res, next) {
  try {
    const actualizado = await eventosService.actualizarEvento(req.params.id, req.body);
    res.json(actualizado);
  } catch (err) {
    next(err);
  }
}

export async function destroy(req, res, next) {
  try {
    await eventosService.eliminarEvento(req.params.id);
    res.json({ mensaje: 'Evento eliminado correctamente' });
  } catch (err) {
    next(err);
  }
}