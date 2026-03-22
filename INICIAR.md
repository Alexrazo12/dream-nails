# 🚀 Cómo iniciar Dream Nails en tu PC

## PASO 1 — Base de datos
1. Abre XAMPP y activa MySQL
2. Entra a phpMyAdmin: http://localhost/phpmyadmin
3. Crea una base de datos llamada: dream_nails
4. Importa el archivo: backend/database.sql

## PASO 2 — Configura tu contraseña MySQL (si usas contraseña)
Edita el archivo: backend/.env
Cambia la línea: DB_PASSWORD=   ← pon tu contraseña aquí

## PASO 3 — Inicia el Backend
Abre CMD en esta carpeta y ejecuta:

  cd backend
  npm install
  npm run dev

Debe aparecer:
  ✅ MySQL conectado correctamente
  🚀 Servidor corriendo en http://localhost:4000

## PASO 4 — Inicia el Frontend
Abre OTRA ventana de CMD y ejecuta:

  cd frontend
  npm install
  npm run dev

## PASO 5 — Abre en el navegador
  Página principal:  http://localhost:5173
  Panel admin:       http://localhost:5173/admin/login
  
  Usuario: admin@dream.com
  Contraseña: admin123

---
⚠️ Nota: Ambas ventanas de CMD deben permanecer abiertas mientras uses la app.
