import * as authService from '../services/auth.service.js';

export async function registro(req, res, next) {
  try {
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password || String(password).length < 8) {
      return res.status(400).json({
        error: 'nombre, email y password (mínimo 8 caracteres) son obligatorios'
      });
    }
    const usuario = await authService.registrar({ nombre, email, password });
    res.status(201).json(usuario);
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'email y password son obligatorios' });
    }
    const resultado = await authService.login({ email, password });
    res.json(resultado);
  } catch (err) {
    next(err);
  }
}