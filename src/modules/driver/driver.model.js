import { db } from '../../config/database.js';

function getVehiculosPorZona(zona) {
  return db.prepare(`
    SELECT * FROM vehiculos
    WHERE LOWER(zona) = LOWER(?)
  `).all(zona);
}

export { getVehiculosPorZona };