const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('./swagger.json');

const app = express();

// Configuración de middlewares con límite ampliado para imágenes (Base64)
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Hacer pública la carpeta 'uploads' para que las fotos de perfil se puedan ver desde el navegador
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ruta de la documentación Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));

// Importación de rutas de la aplicación
const usuarioRoutes = require('./src/routes/usuario');
const viajeRoutes = require('./src/routes/viaje');
const solicitudRoutes = require('./src/routes/solicitud');
const pasajeroRoutes = require('./src/routes/pasajero');
const vehiculoRoutes = require('./src/routes/vehiculo');
const conductorRoutes = require('./src/routes/conductor');
const estadoRoutes = require('./src/routes/estado');
const finalizarViajeRoutes = require('./src/routes/finalizarViaje');

// Endpoints principales (Soportan tanto singular como plural para evitar errores 404)
app.use('/api/usuario', usuarioRoutes);
app.use('/api/usuarios', usuarioRoutes);

app.use('/api/viaje', viajeRoutes);
app.use('/api/viajes', viajeRoutes);

app.use('/api/solicitud', solicitudRoutes);
app.use('/api/solicitudes', solicitudRoutes);

app.use('/api/pasajero', pasajeroRoutes);
app.use('/api/pasajeros', pasajeroRoutes);

app.use('/api/vehiculo', vehiculoRoutes);
app.use('/api/vehiculos', vehiculoRoutes);

app.use('/api/conductor', conductorRoutes);
app.use('/api/conductores', conductorRoutes);

app.use('/api/estado', estadoRoutes);

app.use('/api/finalizar-viaje', finalizarViajeRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});