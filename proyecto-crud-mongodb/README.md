
# Julieta Records – E‑commerce de Discos (API REST)

API RESTful de ejemplo para un e-commerce **Julieta Records** de CDs de **Rock Nacional**, **Pop** y **Rock Internacional**. 
Incluye CRUD de **Productos** y **Categorías**, y autenticación de **Usuarios** con JWT. 
Arquitectura con **capa de servicios**, controladores delgados, y conexión a **MongoDB** con Mongoose.

> Este proyecto sigue los requisitos del TP (CRUD, capa de servicios, JWT opcional, CORS, .env, populate, códigos de estado, etc.).

## Tecnologías
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- CORS, dotenv, morgan

## Estructura
```
proyecto-crud-mongodb/
├─ app.js
├─ .env.example
├─ package.json
├─ src/
│  ├─ config/db.js
│  ├─ middleware/verifyToken.js
│  ├─ models/
│  │  ├─ categoryModel.js
│  │  ├─ productModel.js
│  │  └─ userModel.js
│  ├─ services/
│  │  ├─ categoryService.js
│  │  ├─ productService.js
│  │  └─ userService.js
│  ├─ controllers/
│  │  ├─ categoryController.js
│  │  ├─ productController.js
│  │  └─ userController.js
│  ├─ routes/
│  │  ├─ categoryRoute.js
│  │  ├─ productRoute.js
│  │  └─ userRoute.js
│  └─ seed/seed.js
└─ .gitignore
```

## Configuración
1. **Clonar** el repositorio o descargar este proyecto.
2. Crear el archivo **.env** en la raíz copiando desde `.env.example`:
   ```env
MONGODB_URI=mongodb+srv://<TU_USUARIO>:<TU_PASSWORD>@julietaperez.p1xjjnb.mongodb.net/julieta_records?retryWrites=true&w=majority&appName=JulietaPerez
PORT=4000
JWT_SECRET=supersecreto-julieta
```
   > Si usas **MongoDB Atlas**, reemplaza `MONGODB_URI` por tu cadena de conexión de Atlas.
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. (Opcional) Cargar datos de prueba (categorías, productos y usuario admin):
   ```bash
   npm run seed
   ```
5. Levantar el server:
   ```bash
   npm run dev
   # o
   npm start
   ```

## Endpoints

### Auth (`/api/auth`)
- `POST /register` — Crea usuario `{ name, email, password }`
- `POST /login` — Devuelve `{ token }`

> Guarda el token y úsalo como **Bearer** para rutas protegidas.

### Categorías (`/api/categories`)
- `GET /` — Lista categorías
- `GET /:id` — Obtiene una categoría
- `POST /` — **Protegido**. Crea categoría
- `PUT /:id` — **Protegido**. Actualiza categoría
- `DELETE /:id` — **Protegido**. Elimina categoría

### Productos (`/api/products`)
- `GET /` — Lista productos (con `category` **populate**)
- `GET /:id` — Obtiene un producto (con `category` **populate**)
- `POST /` — **Protegido**. Crea producto
- `PUT /:id` — **Protegido**. Actualiza producto
- `DELETE /:id` — **Protegido**. Elimina producto

## Datos mock incluidos en la seed
- **Rock Nacional**: *Signos* y *Canción Animal* (Soda Stereo)
- **Pop**: *1989* y *Speak Now* (Taylor Swift)
- **Rock Internacional**: *Use Your Illusion I* y *Use Your Illusion II* (Guns N’ Roses)

Usuario admin creado automáticamente (si no existe):
```
email: admin@ecommerce.com
pass:  admin123
```

## Pruebas rápidas con cURL
```bash
# Login
curl -sX POST http://localhost:4000/api/auth/login   -H "Content-Type: application/json"   -d '{"email":"admin@ecommerce.com","password":"admin123"}'

# Listar productos
curl -s http://localhost:4000/api/products

# Crear categoría (requiere TOKEN)
curl -sX POST http://localhost:4000/api/categories   -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json"   -d '{"name":"Ejemplo","description":"Demo"}'
```

## Notas
- Cambia `JWT_SECRET` en producción.
- Los precios/stock son de ejemplo.
- Las rutas **POST/PUT/DELETE** están protegidas con JWT.

¡Éxitos con la entrega! ✨


## Atlas (tip rápido)
- En **MongoDB Atlas**: *Connect → Connect your application* y copiás la cadena.
- Reemplazá `<TU_USUARIO>` y `<TU_PASSWORD>` en `.env`.
- El nombre de base usado es **julieta_records** (podés cambiarlo si querés).
