-- ============================================
-- DREAM ESTUDIO DE UÑAS - Base de Datos MySQL
-- ============================================

CREATE DATABASE IF NOT EXISTS dream_nails CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dream_nails;

-- ADMINISTRADORES
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- SERVICIOS
CREATE TABLE IF NOT EXISTS servicios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  precio_desde DECIMAL(10,2) NOT NULL,
  duracion_min INT DEFAULT 60,
  activo BOOLEAN DEFAULT TRUE,
  orden INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- CITAS
CREATE TABLE IF NOT EXISTS citas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre_cliente VARCHAR(150) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  email VARCHAR(150),
  servicio_id INT,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  notas TEXT,
  estado ENUM('pendiente', 'confirmada', 'completada', 'cancelada') DEFAULT 'pendiente',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (servicio_id) REFERENCES servicios(id) ON DELETE SET NULL
);

-- GALERÍA
CREATE TABLE IF NOT EXISTS galeria (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150),
  descripcion TEXT,
  imagen_url VARCHAR(500) NOT NULL,
  categoria ENUM('acrilicas','semipermanente','nail_art','french','encapsulados','otros') DEFAULT 'otros',
  destacada BOOLEAN DEFAULT FALSE,
  orden INT DEFAULT 0,
  activa BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- DATOS INICIALES
-- ============================================

-- Admin por defecto: admin@dream.com / admin123
INSERT INTO admins (nombre, email, password) VALUES
('Administrador', 'admin@dream.com', '$2a$10$rOzJqCBuKLPUJV5jN7VWI.3ZGQ9D3P1mXvHdXqEwUkI2rqB1fVcH6');

-- Servicios iniciales
INSERT INTO servicios (nombre, descripcion, precio_desde, duracion_min, orden) VALUES
('Uñas Acrílicas', 'Extensiones resistentes con acabados perfectos. Disponibles en formas almendra, stiletto, coffin y cuadradas.', 350.00, 90, 1),
('Semipermanente', 'Esmalte gel de larga duración que mantiene tu brillo hasta 3 semanas sin astillarse.', 250.00, 60, 2),
('Nail Art & Diseño', 'Diseños únicos y personalizados: florales, abstractos, minimalistas, 3D. Cada uña una obra de arte.', 50.00, 30, 3),
('French Premium', 'French clásico o moderno con flores, láminas y elementos 3D encapsulados para un look sofisticado.', 400.00, 90, 4),
('Encapsulados', 'Elementos decorativos encapsulados en acrílico o gel para un diseño de larga duración.', 450.00, 120, 5),
('Relleno Acrílico', 'Mantenimiento y relleno de uñas acrílicas cada 2-3 semanas para mantener el look perfecto.', 280.00, 60, 6);
