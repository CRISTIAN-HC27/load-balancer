import app from './src/app.js';
import { initDB } from './src/config/database.js';

const PORT = process.env.PORT || 3001;

try {
  initDB();
} catch (error) {
  console.error('Error al inicializar la base de datos:', error);
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Réplica corriendo en http://localhost:${PORT}`);
});