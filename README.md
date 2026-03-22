# 💅 Dream Estudio de Uñas — Web App Completa

Stack: **React + Vite** (frontend) · **Node.js + Express** (backend) · **MySQL** (base de datos)

---

## 📁 Estructura del proyecto

```
dream-nails/
├── backend/
│   ├── config/db.js          ← Conexión MySQL
│   ├── middleware/auth.js     ← Protección JWT
│   ├── routes/
│   │   ├── auth.js           ← Login admin
│   │   ├── citas.js          ← CRUD citas
│   │   ├── servicios.js      ← CRUD servicios
│   │   └── galeria.js        ← Subir/borrar fotos
│   ├── database.sql          ← Esquema + datos iniciales
│   ├── server.js             ← Servidor Express
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Galeria.jsx
    │   │   ├── Agendar.jsx
    │   │   └── admin/
    │   │       ├── AdminLogin.jsx
    │   │       ├── AdminDashboard.jsx
    │   │       ├── AdminCitas.jsx
    │   │       ├── AdminGaleria.jsx
    │   │       └── AdminServicios.jsx
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   └── AdminLayout.jsx
    │   ├── context/AuthContext.jsx
    │   ├── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    └── .env.example
```

---

## 🖥 INSTALACIÓN LOCAL (en tu computadora)

### Requisitos previos
- [Node.js](https://nodejs.org) v18 o superior
- [MySQL](https://dev.mysql.com/downloads/installer/) 8.0+
- [Git](https://git-scm.com) (opcional)

---

### PASO 1 — Crear la base de datos

1. Abre **MySQL Workbench** o la terminal de MySQL
2. Ejecuta el archivo `backend/database.sql`:

```sql
-- En MySQL Workbench: File → Open SQL Script → selecciona database.sql → ▶ Run
-- O en terminal:
mysql -u root -p < backend/database.sql
```

Esto crea la base de datos `dream_nails` con todas las tablas y datos iniciales.

---

### PASO 2 — Configurar el backend

```bash
# Entra a la carpeta backend
cd backend

# Instala dependencias
npm install

# Crea el archivo .env copiando el ejemplo
cp .env.example .env
```

Abre `.env` con cualquier editor y edita:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=TU_CONTRASEÑA_MYSQL    ← Cambia esto
DB_NAME=dream_nails
JWT_SECRET=cualquier_texto_largo_secreto_aqui
FRONTEND_URL=http://localhost:5173
PORT=4000
```

Inicia el servidor:

```bash
npm run dev
# ✅ Verás: Servidor corriendo en http://localhost:4000
# ✅ Verás: MySQL conectado correctamente
```

---

### PASO 3 — Configurar el frontend

Abre **otra terminal**:

```bash
# Entra a la carpeta frontend
cd frontend

# Instala dependencias
npm install

# Crea el .env
cp .env.example .env
```

El `.env` del frontend ya tiene:
```env
VITE_API_URL=http://localhost:4000/api
```

Inicia el frontend:

```bash
npm run dev
# ✅ Verás: Local: http://localhost:5173
```

---

### PASO 4 — Abre la app

| URL | Página |
|-----|--------|
| http://localhost:5173 | Sitio público |
| http://localhost:5173/galeria | Galería |
| http://localhost:5173/agendar | Agendar cita |
| http://localhost:5173/admin | Panel admin |

**Credenciales admin por defecto:**
- Email: `admin@dream.com`
- Contraseña: `admin123`

> ⚠️ **¡Cambia la contraseña al entrar por primera vez!**

---

## 🌐 PUBLICAR EN INTERNET (gratuito / económico)

### Opción recomendada: Railway + Vercel

**Costo:** Backend + MySQL en Railway ~$5 USD/mes · Frontend en Vercel GRATIS

---

### PASO A — Publicar backend en Railway

1. Ve a [railway.app](https://railway.app) → crea cuenta con GitHub
2. Click **"New Project" → "Deploy from GitHub repo"**
3. Sube tu carpeta `backend/` a un repositorio de GitHub primero:
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Dream Nails Backend"
   # Crea repo en github.com y conecta
   ```
4. En Railway, selecciona el repo del backend
5. Ve a **Variables** y agrega las mismas variables del `.env`:
   ```
   DB_HOST     → (lo da Railway al crear MySQL)
   DB_USER     → (lo da Railway)
   DB_PASSWORD → (lo da Railway)
   DB_NAME     → dream_nails
   JWT_SECRET  → tu_secreto_aqui
   PORT        → 4000
   ```
6. Agrega un servicio MySQL: **"+ New" → Database → MySQL**
7. Railway te da las credenciales — ponlas en las variables de arriba
8. Railway te da una URL pública tipo: `https://dream-nails-backend.up.railway.app`

---

### PASO B — Ejecutar database.sql en Railway MySQL

En Railway, en el servicio MySQL:
- Click **"Connect"** → copia el connection string
- O usa TablePlus/MySQL Workbench con las credenciales de Railway
- Ejecuta el archivo `database.sql`

---

### PASO C — Publicar frontend en Vercel

1. Ve a [vercel.com](https://vercel.com) → crea cuenta con GitHub
2. Sube la carpeta `frontend/` a GitHub:
   ```bash
   cd frontend
   git init
   git add .
   git commit -m "Dream Nails Frontend"
   ```
3. En Vercel: **"New Project"** → importa el repo del frontend
4. En **Environment Variables** agrega:
   ```
   VITE_API_URL = https://TU-URL-DE-RAILWAY.up.railway.app/api
   ```
5. Click **Deploy** ✅

Vercel te dará una URL pública tipo:
`https://dream-nails.vercel.app`

---

### PASO D — Conectar frontend ↔ backend

En Railway, en las variables del backend, actualiza:
```
FRONTEND_URL = https://dream-nails.vercel.app
```

¡Listo! Tu app estará en vivo 🎉

---

## 🔐 Seguridad importante antes de publicar

1. **Cambia la contraseña del admin** — entra al panel y cámbiala
2. **Cambia el JWT_SECRET** — pon una cadena larga y aleatoria
3. **Elimina la línea de credenciales por defecto** en `database.sql` si quieres mayor seguridad

---

## 📱 Funcionalidades incluidas

### Sitio público
- ✅ Home con hero, servicios, galería y formulario de citas
- ✅ Galería con filtros por categoría y lightbox
- ✅ Página de agendar con horarios disponibles en tiempo real
- ✅ Diseño responsive (móvil y escritorio)

### Panel admin (`/admin`)
- ✅ Login seguro con JWT
- ✅ Dashboard con estadísticas de citas
- ✅ Gestión de citas: ver, confirmar, completar, cancelar
- ✅ Galería: subir, destacar y eliminar fotos
- ✅ Servicios: crear, editar precios y descripciones

---

## 🆘 Problemas comunes

| Problema | Solución |
|----------|----------|
| `Error MySQL` | Verifica contraseña en `.env` |
| `CORS error` | Asegura que `FRONTEND_URL` en backend sea exacto |
| Las fotos no cargan | Verifica que `VITE_API_URL` apunte al backend correcto |
| `Token inválido` | Vuelve a hacer login; el token expiró |

---

## 📞 Soporte

Si necesitas ayuda con el despliegue, contacta a tu desarrollador
o escribe al equipo de soporte.

**Dream Estudio de Uñas · San Luis Potosí · 444 419 1494**
