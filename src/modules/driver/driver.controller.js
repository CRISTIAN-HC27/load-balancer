import { getVehiculosPorZona } from './driver.model.js';

const PORT = process.env.PORT || 3001;

function consultarEstado(req, res) {
  const { zona } = req.query;

  if (!zona) {
    return res.status(400).json({
      error: 'El parámetro zona es requerido',
      ejemplo: '/estado?zona=centro'
    });
  }

  const resultado = getVehiculosPorZona(zona);

  return res.json({
    replica: PORT,
    zona: zona.toLowerCase(),
    resultado,
    timestamp: new Date().toISOString()
  });
}

export { consultarEstado };