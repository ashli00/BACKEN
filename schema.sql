DROP DATABASE IF EXISTS help_movil_AS;
CREATE DATABASE help_movil_AS;
USE help_movil_AS;

-- 1. Tabla tipo de usuario
CREATE TABLE tipo (
    id_tipo INT AUTO_INCREMENT PRIMARY KEY,
    descripcion VARCHAR(50) NOT NULL
); 

-- 2. Tabla estado (para viajes y solicitudes)
CREATE TABLE estado (
    id_estado INT AUTO_INCREMENT PRIMARY KEY,
    descripcion VARCHAR(50) NOT NULL
);

-- 3. Tabla usuario
CREATE TABLE usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido_paterno VARCHAR(50) NOT NULL,
    apellido_materno VARCHAR(50),
    matricula VARCHAR(50) UNIQUE,
    correo VARCHAR(100) UNIQUE NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    telefono VARCHAR(20),
    fecha_de_nacimiento DATE,
    fotoPerfil LONGTEXT,
    id_tipo INT NOT NULL,
    FOREIGN KEY (id_tipo) REFERENCES tipo(id_tipo) 
);

-- 4. Tabla pasajero
CREATE TABLE pasajero (
    id_pasajero INT AUTO_INCREMENT PRIMARY KEY,
    ubicacion_actual VARCHAR(100),
    id_usuario INT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

-- 5. Tabla conductor
CREATE TABLE conductor (
    id_conductor INT AUTO_INCREMENT PRIMARY KEY,
    numero_de_licencia VARCHAR(50) UNIQUE NOT NULL,
    id_usuario INT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

-- 6. Tabla vehiculo
CREATE TABLE vehiculo (
    id_vehiculo INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(50) NOT NULL,
    modelo VARCHAR(50) NOT NULL,
    anio INT NOT NULL,
    placas VARCHAR(20) UNIQUE NOT NULL,
    color VARCHAR(30),
    capacidad INT NOT NULL,
    id_conductor INT NOT NULL,
    FOREIGN KEY (id_conductor) REFERENCES conductor(id_conductor) ON DELETE CASCADE
);

-- 7. Tabla viaje
CREATE TABLE viaje (
    id_viaje INT AUTO_INCREMENT PRIMARY KEY,
    origen VARCHAR(100) NOT NULL,
    destino VARCHAR(100) NOT NULL,
    fecha_y_hora DATETIME NOT NULL,
    precio DECIMAL(8,2) NOT NULL,
    lugares_disponibles INT NOT NULL,
    id_conductor INT NOT NULL,
    id_estado INT NOT NULL,
    FOREIGN KEY (id_conductor) REFERENCES conductor(id_conductor) ON DELETE CASCADE,
    FOREIGN KEY (id_estado) REFERENCES estado(id_estado)
);

-- 8. Tabla solicitudes
CREATE TABLE solicitudes (
    id_solicitud INT AUTO_INCREMENT PRIMARY KEY,
    id_viaje INT NOT NULL,
    id_pasajero INT NOT NULL,
    id_estado INT NOT NULL DEFAULT 1, -- Por defecto estado 1 (ej. pendiente/disponible)
    FOREIGN KEY (id_viaje) REFERENCES viaje(id_viaje) ON DELETE CASCADE,
    FOREIGN KEY (id_pasajero) REFERENCES pasajero(id_pasajero) ON DELETE CASCADE,
    FOREIGN KEY (id_estado) REFERENCES estado(id_estado)
);

-- 9. Tabla finalizar_viaje
CREATE TABLE finalizar_viaje (
    id_finalizacion INT AUTO_INCREMENT PRIMARY KEY,
    id_viaje INT NOT NULL,
    pago DECIMAL(8,2),
    FOREIGN KEY (id_viaje) REFERENCES viaje(id_viaje) ON DELETE CASCADE
);


-- ==========================================
-- DATOS DE PRUEBA INICIALES
-- ==========================================

-- Inserción de Tipos de Usuario
INSERT INTO tipo (descripcion) VALUES 
('administrador'), -- ID 1
('conductor'),     -- ID 2
('pasajero');      -- ID 3

-- Inserción de Estados de Viaje / Solicitud
INSERT INTO estado (descripcion) VALUES 
('disponible'),    -- ID 1
('en curso'),      -- ID 2
('completado'),    -- ID 3
('cancelado');     -- ID 4

-- Inserción de Usuarios de Prueba
INSERT INTO usuario (nombre, apellido_paterno, apellido_materno, matricula, correo, contrasena, telefono, fecha_de_nacimiento, id_tipo) VALUES 
('Carlos', 'Pérez', 'Gómez', '10050101', 'carlos.perez@universidad.edu.mx', 'pass123', '2221112222', '2002-04-12', 1),
('Alicia', 'Hernandez', 'Ramirez', '10050202', 'alicia.hernandez@universidad.edu.mx', 'pass456', '2231056254', '2001-08-25', 2),
('Luis', 'Rodríguez', 'Sánchez', '10050201', 'luis.rodriguez@universidad.edu.mx', 'pass789', '2225556666', '2004-09-22', 3);

-- Inserción de Conductor (Asociado al usuario 2 - Alicia)
INSERT INTO conductor (numero_de_licencia, id_usuario) VALUES 
('ACD-123456', 2);

-- Inserción de Pasajero (Asociado al usuario 3 - Luis)
INSERT INTO pasajero (ubicacion_actual, id_usuario) VALUES 
('Av. Juárez #123', 3);

-- Inserción de Vehículo (Asociado al conductor 1)
INSERT INTO vehiculo (marca, modelo, anio, placas, color, capacidad, id_conductor) VALUES 
('Toyota', 'RAV4 2025', 2026, 'PCB-96-04', 'Verde', 3, 1);

-- Inserción de Viaje (Asociado al conductor 1 y estado 1 'disponible')
INSERT INTO viaje (origen, destino, fecha_y_hora, precio, lugares_disponibles, id_conductor, id_estado) VALUES 
('CUap', 'Facultad de Medicina', '2026-06-06 08:30:00', 35.50, 3, 1, 1);

-- Inserción de solicitud de prueba
INSERT INTO solicitudes (id_viaje, id_pasajero, id_estado) VALUES (1, 1, 1);

-- Inserción de finalizar viaje de prueba
INSERT INTO finalizar_viaje (id_viaje, pago) VALUES (1, 35.50);

SELECT * FROM tipo;
SELECT * FROM usuario;
SELECT * FROM pasajero;
SELECT * FROM conductor;
SELECT * FROM vehiculo;
SELECT * FROM estado;
SELECT * FROM viaje;
SELECT * FROM solicitudes;
SELECT * FROM finalizar_viaje;