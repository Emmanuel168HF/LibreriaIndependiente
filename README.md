# Casa de Tinta: catálogo y gestión de libros

Sitio web de una librería independiente con catálogo público dinámico y un panel para administrar libros. Express sirve las páginas existentes y una API conectada a MySQL; el navegador consume la API mediante Fetch.

## Tecnologías

- Node.js y Express
- MySQL y `mysql2/promise`
- `dotenv`
- HTML5, CSS3 y JavaScript con Fetch API

## Arquitectura

El proyecto conserva las páginas y los recursos originales en la raíz (`index.html`, `menu.html`, `css/`, `js/` e `img/`). Express publica esa carpeta como contenido estático. `app.js` implementa las rutas REST, `conexion.js` administra un pool MySQL y `database/libreria.sql` crea la base y su tabla. `js/catalogo.js` carga el catálogo público y `js/libros.js` gestiona el formulario y la tabla administrativa.

## Estructura

```text
LibreriaIndependiente/
├── app.js
├── conexion.js
├── package.json
├── .env
├── database/
│   └── libreria.sql
├── css/
│   └── estilos.css
├── js/
│   ├── sitio.js
│   ├── catalogo.js
│   └── libros.js
├── img/
├── index.html
├── menu.html
├── gestion.html
├── nosotros.html
├── promociones.html
└── contacto.html
```

## Instalación y configuración

1. Instala Node.js y MySQL (por ejemplo, inicia MySQL desde XAMPP).
2. Desde la carpeta del proyecto, instala las dependencias:

   ```powershell
   npm install
   ```

3. Crea la base de datos, la tabla y los libros de ejemplo. En XAMPP, abre PowerShell desde la carpeta del proyecto y ejecuta:

   ```powershell
   & 'C:\xampp\mysql\bin\mysql.exe' -u root -p < .\database\libreria.sql
   ```

   Si el usuario local no tiene contraseña, omite `-p`:

   ```powershell
   & 'C:\xampp\mysql\bin\mysql.exe' -u root < .\database\libreria.sql
   ```

   También puedes abrir `database/libreria.sql` en MySQL Workbench y ejecutarlo.

4. Completa `.env` con las credenciales de tu instancia local. No compartas ni subas este archivo:

   ```dotenv
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_PORT=3306
   DB_NAME=libreria_independiente
   DB_SSL=false
   PORT=3000
   ```

   `.env` está excluido mediante `.gitignore`.

   En Railway, las variables `MYSQLHOST`, `MYSQLPORT`, `MYSQLUSER`,
   `MYSQLPASSWORD` y `MYSQLDATABASE` se pueden usar directamente.
   También se pueden declarar aliases `DB_HOST`, `DB_PORT`, `DB_USER`,
   `DB_PASSWORD` y `DB_NAME`; la conexión acepta ambos formatos. No copies
   valores reales al código ni al repositorio.

   Para una conexión remota MySQL 8 que exige `caching_sha2_password`,
   configura `DB_SSL=true` en el proveedor. La conexión valida el certificado
   TLS; si el proveedor usa una CA privada, configura además `DB_SSL_CA` con
   el certificado CA PEM correspondiente. No actives la recuperación no
   verificada de claves RSA como sustituto de TLS.

5. Inicia el servidor:

   ```powershell
   npm start
   ```

   Abre `http://localhost:3000/` para el sitio, `http://localhost:3000/menu.html` para el catálogo y `http://localhost:3000/gestion.html` para administrar el inventario.

## API

| Método | Ruta | Resultado |
| --- | --- | --- |
| GET | `/libros` | Lista de libros |
| GET | `/libros/:id` | Libro por identificador |
| POST | `/libros` | Crea un libro; responde 201 |
| PUT | `/libros/:id` | Actualiza todos los campos del libro |
| DELETE | `/libros/:id` | Elimina el libro |

Los errores de validación devuelven 400, los identificadores sin coincidencia 404 y los errores internos 500. Los campos de texto no pueden estar vacíos o contener solo espacios; el año debe ser entero y no futuro; los ejemplares deben ser enteros no negativos. Las consultas SQL usan parámetros `?`.

## Operaciones CRUD

La página de gestión permite registrar libros, consultar el inventario, buscar un libro por ID, editar sus datos y eliminarlo tras confirmación. Tras registrar, modificar o eliminar, la tabla se vuelve a consultar sin recargar la página. El catálogo público consulta la misma API y muestra título, autor, editorial y existencias.
