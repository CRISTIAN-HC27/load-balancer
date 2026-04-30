import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import vehiculoRoutes from './modules/driver/driver.route.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.json());
app.use(express.static(join(__dirname, '../public')));

app.use('/api', vehiculoRoutes);

app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    replica: process.env.PORT || 3001,
    timestamp: new Date().toISOString()
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

export default app;