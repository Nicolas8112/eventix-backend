import 'dotenv/config';
import http from 'http';
import { app } from './app.js';
import { iniciarTiempoReal } from './tiemporeal.js';

const PORT = process.env.PORT || 3000;
const servidorHttp = http.createServer(app);

iniciarTiempoReal(servidorHttp);

servidorHttp.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Eventix core escuchando en http://localhost:${PORT}`);
});