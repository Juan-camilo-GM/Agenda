# Agenda de Contactos (Fullstack)

Aplicación CRUD de agenda de contactos desarrollada con **Node.js + Express + MongoDB** en el backend y **HTML, CSS, JavaScript vanilla** en el frontend.  

Permite **crear, listar, editar y eliminar contactos** de forma sencilla.  
Es mi primer proyecto fullstack 🚀.  

---

## Estructura del proyecto

Agenda/
│── agenda-backend/ # API con Express + MongoDB
│── agenda-frontend/ # Frontend con HTML, CSS y JS
│── README.md # Documentación
│── .gitignore


---

## Tecnologías usadas

- **Backend**: Node.js, Express, MongoDB, Mongoose  
- **Frontend**: HTML, CSS, JavaScript vanilla  
- **Otros**: CORS, Fetch API  

---

## Cómo ejecutar el proyecto

### 1.Clonar el repositorio
```bash
git clone https://github.com/TU-USUARIO/agenda-contactos.git
cd agenda-contactos

### 2.Backend

1. Ir a la carpeta agenda-backend:
cd agenda-backend

2. Instalar dependencias:
npm install

3. Crear un archivo .env (si no lo tiene ya) con tu conexion a MongoDB:
MONGO_URI=tu-conexion-a-mongodb
PORT=3000

4. Iniciar el servidor:
node index.js

### 3.Frontend

1. Ir a la carpeta agenda-frontend:
cd agenda-frontend

2. Abrir el archivo index.html en tu navegador

Funcionalidades

➕ Agregar un contacto

📋 Listar contactos

✏️ Editar contacto existente

❌ Eliminar contacto

🔍 Buscar contacto por nombre, teléfono o correo### 4.Usar la agenda

