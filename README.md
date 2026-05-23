# Proyecto Final- Taller Node 

Este proyecto es una API REST con Express.js y un Frontend en HTML5/CSS3 estático, protegido mediante autenticación con tokens JWT.

##  Instrucciones de Inicio Rápido

### 1. Requisitos Previos
* Tener instalado **Node.js**
* Tener instalado **XAMPP** o cualquier bd con MySQL

### 2. Configuración de la Base de Datos
1. Abrir **phpMyAdmin** (`http://localhost/phpmyadmin`).
2. Crea una nueva base de datos llamada `taller`.
3. Importa el archivo `database.sql` (incluido en la raíz de este proyecto)

### 3. Crear archivo .env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=taller
JWT_SECRET=clave_secreta_uaq_325835

### 4. Instalacion y arranque
# Instalar dependencias
npm install

# Iniciar el servidor
node app.js

### 5.Se incluye la bd en un .sql para mayor facilidad y el usuario admin es el siguiente:
test@correo.com
password : 123 (esta cifrada con el token la contraseña)