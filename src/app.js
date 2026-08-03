const express = require('express');
const cors = require('cors');

// Importar rutas de todos tus módulos
const usuarioRoutes = require('./routes/usuario');
const pasajeroRoutes = require('./routes/pasajero'); // Ajusta el nombre si tu archivo se llama diferente
const conductorRoutes = require('./routes/conductor');
const vehiculoRoutes = require('./routes/vehiculo');
const viajeRoutes = require('./routes/viaje');
const solicitudRoutes = require('./routes/solicitud');
const estadoRoutes = require('./routes/estado');
const finalizarViajeRoutes = require('./routes/finalizarViaje');

// Importar la configuración de Swagger si la tienes separada
const setupSwagger = require('../swagger.js'); // O './swagger.js' dependiendo de dónde esté ubicado

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Ruta base de prueba
app.get('/', (req, res) => {
  res.send('API Help Móvil funcionando correctamente');
});

// Registrar y montar los 5+ módulos bajo el prefijo /api/
app.use('/api/usuario', usuarioRoutes);
app.use('/api/pasajero', pasajeroRoutes);
app.use('/api/conductor', conductorRoutes);
app.use('/api/vehiculo', vehiculoRoutes);
app.use('/api/viaje', viajeRoutes);
app.use('/api/solicitud', solicitudRoutes);
app.use('/api/estado', estadoRoutes);
app.use('/api/finalizar-viaje', finalizarViajeRoutes);

// Configurar la documentación de Swagger en /api-docs
if (typeof setupSwagger === 'function') {
  setupSwagger(app);
}

module.exports = app;