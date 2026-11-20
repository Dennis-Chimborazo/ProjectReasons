<div align="center">
  <img src="frontend/public/images/logo.webp" alt="Logo de REASONS" width="140">

  <h1>REASONS</h1>
  <p><em>Research in Engineering and Advanced Sustainable Operations, Nature, and Society</em></p>

  <img src="https://img.shields.io/badge/Angular-21-DD0031?logo=angular" alt="Angular 21">
  <img src="https://img.shields.io/badge/Express-5-222222?logo=express" alt="Express 5">
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&amp;logoColor=white" alt="PostgreSQL 16">
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&amp;logoColor=white" alt="Docker Compose">

  <p><a href="#explora-el-portal">Explora el portal</a> · <a href="#estructura-del-proyecto">Estructura</a> · <a href="#ejecución-local">Ejecución local</a></p>
</div>

## Explora el portal

**ProjectReasons** reúne el trabajo del grupo de investigación REASONS en un portal público con un panel para administrar su contenido.

| Sección | Qué encontrarás |
| --- | --- |
| 🏠 **Inicio** | Presentación del grupo, objetivos y líneas de investigación. |
| 🔬 **Investigaciones** | Listado y fichas de los proyectos del grupo. |
| 📄 **Artículos** | Publicaciones científicas y sus fichas de detalle. |
| 👥 **Nosotros** | Perfiles de los integrantes y enlaces a sus redes. |
| ✉️ **Contacto** | Información de contacto del grupo. |

<details>
<summary><strong>🔐 ¿Qué se puede gestionar desde el panel?</strong></summary>

Después de iniciar sesión, el panel permite gestionar el contenido de inicio, los proyectos, las publicaciones, los integrantes y la información de contacto.

</details>

## Estructura del proyecto

| Carpeta | Función | Tecnologías |
| --- | --- | --- |
| [`frontend/`](frontend/) | Portal público y panel administrativo | Angular, TypeScript y Tailwind CSS |
| [`backend/`](backend/) | API REST, autenticación y acceso a datos | Express, Sequelize y Zod |
| [`docker/`](docker/) | Servicio de base de datos para desarrollo | PostgreSQL y Docker Compose |

## Ejecución local

Necesitas Node.js compatible con Angular 21, npm y Docker con Compose. Ejecuta los siguientes comandos desde la raíz del repositorio.

### 1. Levanta PostgreSQL

```bash
docker compose -f docker/docker-compose.yml up -d
```

### 2. Configura e inicia el backend

Crea `backend/.env` con los valores locales definidos en Docker Compose y elige una clave para firmar los tokens JWT.

```dotenv
DB_HOST=localhost
DB_PORT=5434
DB_DATABASE=DatabaseReasons
DB_USERNAME=reasons
DB_PASSWORD=reasons
PORT=3000
SECRET_JWT_KEY=reemplaza_este_valor_con_una_clave_propia
```

```bash
cd backend
npm ci
npm run dev
```

### 3. Inicia el frontend

En otra terminal, desde la raíz del repositorio, ejecuta lo siguiente.

```bash
cd frontend
npm ci
npm start
```

Abre el [portal público](http://localhost:4200/reasons/home-page) o el [inicio de sesión](http://localhost:4200/login).

<details>
<summary><strong>📡 Rutas principales de la API</strong></summary>

La URL base local es `http://localhost:3000/api`.

| Recurso | Ruta |
| --- | --- |
| Información del grupo | `/information` |
| Objetivos específicos | `/specific-objectives` |
| Líneas de investigación | `/research-lines` |
| Proyectos | `/projects` |
| Artículos | `/articles` |
| Integrantes | `/members` |
| Enlaces de redes | `/network-links` |
| Contactos | `/contacts` |
| Usuarios | `/users` |

</details>
