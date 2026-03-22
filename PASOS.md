# 💅 Dream Estudio de Uñas — Guía de Instalación Completa

---

## ¿QUÉ NECESITAS INSTALAR PRIMERO?

Antes de todo, instala estos 3 programas gratuitos en tu computadora:

### 1. Node.js
- Ve a: https://nodejs.org
- Descarga la versión que dice **"LTS"** (la recomendada)
- Instálala con todas las opciones por defecto
- Para verificar: abre la terminal y escribe `node --version` → debe mostrar un número

### 2. MySQL
- Ve a: https://dev.mysql.com/downloads/installer/
- Descarga **MySQL Installer for Windows**
- Durante la instalación elige **"Developer Default"**
- Te pedirá crear una contraseña para el usuario `root` → **¡anótala!**

### 3. VS Code (editor de código, opcional pero recomendado)
- Ve a: https://code.visualstudio.com
- Descarga e instala normalmente

---

## PASO 1 — EXTRAER EL PROYECTO

1. Haz clic derecho en el archivo `dream-nails-app.zip`
2. Selecciona **"Extraer todo"**
3. Extrae en una carpeta fácil de encontrar, por ejemplo:
   ```
   C:\Users\TuNombre\Desktop\dream-nails\
   ```

Dentro verás dos carpetas:
```
dream-nails/
├── backend/     ← servidor Node.js
├── frontend/    ← página web React
├── PASOS.md     ← esta guía
└── README.md
```

---

## PASO 2 — CREAR LA BASE DE DATOS

1. Abre **MySQL Workbench** (se instaló con MySQL)
2. Conéctate con tu usuario `root` y la contraseña que creaste
3. En el menú: **File → Open SQL Script**
4. Busca y abre el archivo: `backend/database.sql`
5. Haz clic en el botón **▶ (Execute)** o presiona `Ctrl + Shift + Enter`
6. Verás en el panel izquierdo que apareció la base de datos **dream_nails** ✅

---

## PASO 3 — CONFIGURAR EL BACKEND

### 3.1 Abrir la terminal

- Presiona `Windows + R`, escribe `cmd` y presiona Enter
- O busca "Símbolo del sistema" en el menú inicio

### 3.2 Ir a la carpeta backend

```bash
cd C:\Users\TuNombre\Desktop\dream-nails\backend
```
⚠️ Cambia `TuNombre` por tu nombre de usuario real

### 3.3 Crear el archivo de configuración

```bash
copy .env.example .env
```

### 3.4 Editar el archivo .env

Abre el archivo `.env` con el Bloc de Notas y edítalo así:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=TU_CONTRASEÑA_MYSQL
DB_NAME=dream_nails
DB_PORT=3306
JWT_SECRET=dream_nails_clave_secreta_2025
PORT=4000
FRONTEND_URL=http://localhost:5173
```

⚠️ Cambia `TU_CONTRASEÑA_MYSQL` por la contraseña que pusiste al instalar MySQL

### 3.5 Instalar dependencias

```bash
npm install
```
Espera a que termine (puede tardar 1-2 minutos)

### 3.6 Iniciar el servidor

```bash
npm run dev
```

Si todo está bien verás:
```
🚀 Servidor corriendo en http://localhost:4000
✅ MySQL conectado correctamente
```

**¡Deja esta terminal abierta!**

---

## PASO 4 — CONFIGURAR EL FRONTEND

### 4.1 Abrir OTRA terminal nueva

Abre una segunda ventana de terminal (no cierres la del backend)

### 4.2 Ir a la carpeta frontend

```bash
cd C:\Users\TuNombre\Desktop\dream-nails\frontend
```

### 4.3 Crear el archivo de configuración

```bash
copy .env.example .env
```

El archivo `.env` del frontend ya tiene todo listo:
```
VITE_API_URL=http://localhost:4000/api
```
No necesitas cambiarlo.

### 4.4 Instalar dependencias

```bash
npm install
```
Espera a que termine

### 4.5 Iniciar el frontend

```bash
npm run dev
```

Verás algo como:
```
  VITE v4.x.x  ready in 500ms

  ➜  Local:   http://localhost:5173/
```

---

## PASO 5 — ABRIR LA APLICACIÓN

Abre tu navegador y ve a:

| Página | URL |
|--------|-----|
| 🌐 Sitio público | http://localhost:5173 |
| 🖼 Galería | http://localhost:5173/galeria |
| 📅 Agendar cita | http://localhost:5173/agendar |
| 🔐 Panel Admin | http://localhost:5173/admin |

### Credenciales del panel admin:
- **Email:** admin@dream.com
- **Contraseña:** admin123

⚠️ **¡Cambia la contraseña después de entrar por primera vez!**

---

## PASO 6 — SUBIR TUS FOTOS

1. Ve a http://localhost:5173/admin
2. Inicia sesión
3. Click en **"Galería"** en el menú izquierdo
4. Click en el cuadro de subida y selecciona tu foto
5. Elige la categoría y click en **"Subir foto"**
6. La foto aparece automáticamente en el sitio público ✅

---

## PASO 7 — PUBLICAR EN INTERNET (opcional)

Para que tu página esté disponible para todos en internet:

### Frontend → Vercel (GRATIS)
1. Crea cuenta en https://vercel.com con tu correo
2. Crea cuenta en https://github.com
3. Sube la carpeta `frontend` a GitHub
4. En Vercel: **"New Project"** → conecta tu repo de GitHub
5. Agrega variable de entorno: `VITE_API_URL = https://tu-backend.railway.app/api`
6. Click **Deploy** ✅

### Backend + MySQL → Railway (~$5 USD/mes)
1. Crea cuenta en https://railway.app
2. **"New Project" → "Deploy from GitHub"**
3. Sube la carpeta `backend` a GitHub y conéctala
4. Agrega un servicio MySQL: **"+ New → Database → MySQL"**
5. Copia las credenciales de MySQL que te da Railway a las variables del backend
6. Railway te da una URL pública para tu backend

---

## SOLUCIÓN A PROBLEMAS COMUNES

| Error | Solución |
|-------|----------|
| `Cannot connect to MySQL` | Verifica tu contraseña en el archivo `.env` |
| `npm: command not found` | Node.js no se instaló correctamente, reinicia e intenta de nuevo |
| `Port 4000 already in use` | Cambia `PORT=4001` en el `.env` del backend |
| `CORS error` | Verifica que `FRONTEND_URL` en el backend sea exactamente `http://localhost:5173` |
| Las fotos no cargan | Verifica que `VITE_API_URL` apunte al backend correcto |
| Panel admin no abre | Verifica que el backend esté corriendo (terminal del backend) |

---

## RESUMEN RÁPIDO

Cada vez que quieras usar la app:

**Terminal 1 (backend):**
```bash
cd C:\Users\TuNombre\Desktop\dream-nails\backend
npm run dev
```

**Terminal 2 (frontend):**
```bash
cd C:\Users\TuNombre\Desktop\dream-nails\frontend
npm run dev
```

Luego abre: **http://localhost:5173**

---

📞 **Dream Estudio de Uñas · San Luis Potosí · 444 419 1494**
