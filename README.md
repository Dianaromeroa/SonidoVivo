# Sonido Vivo Frontend

Frontend de Sonido Vivo, una tienda de instrumentos musicales y servicios de reparación. Está desarrollado con **React**, **Vite** y **Bootstrap 5**, y consume la API REST del backend Spring Boot.

## Arquitectura

- **Frontend:** React 19 + Vite en `http://localhost:5173`.
- **Backend:** Spring Boot + JWT en `http://localhost:8080`.
- **Base de datos:** MySQL.
- **Persistencia local:** solo sesión, token JWT y carrito temporal por cliente.

Productos, usuarios, pedidos, mensajes de contacto, solicitudes de reparación y respuestas se almacenan y consultan mediante la API y MySQL.

## Funcionalidades

- Catálogo remoto con categorías, búsqueda, filtros, detalle, productos similares e imágenes WebP.
- Carrito por cliente, control de stock, cupones y checkout conectado a la API.
- Seguimiento de pedidos con estados: `Confirmado → Preparación → Despacho → Entregado` e historial.
- Datos de entrega históricos por pedido: nombre, correo, dirección y comuna ingresados en Checkout.
- Registro e inicio de sesión con roles de cliente, administrador y vendedor.
- **Administración:** creación, edición y eliminación de productos; inventario, avance de pedidos y detalle de despacho.
- **Vendedor:** consulta de inventario, gestión de pedidos y bandeja de mensajes.
- Formularios de contacto y reparación persistidos en backend; respuestas visibles al cliente e inmutables después de enviarse.
- Fallback visual si una imagen de producto no puede cargarse.

## Tecnologías

- React 19
- React Router
- Vite
- Bootstrap 5.3
- CSS propio para la identidad visual de Sonido Vivo
- Vitest + React Testing Library

Bootstrap ya está importado en `src/main.jsx`. Se usa junto al CSS propio para mantener el diseño actual mientras se incorporan gradualmente utilidades y componentes Bootstrap donde aporten valor pedagógico.

## Ejecución integrada

El procedimiento completo está documentado en `A:\Escritorio\proyecto sonido vivo\GUIA_EJECUCION.md`. La opción recomendada utiliza MySQL en Docker, con backend Spring Boot y frontend Vite ejecutándose localmente.

**Requisitos:** Docker Desktop iniciado, Java 21 o superior, Node.js y los puertos `3306`, `8080` y `5173` disponibles.

Abre tres terminales de PowerShell:

```powershell
# Terminal 1 — MySQL
cd "A:\Escritorio\proyecto sonido vivo\Proyecto_sonido_vivo_backend"
docker compose up -d mysql
docker compose ps

# Terminal 2 — Backend
cd "A:\Escritorio\proyecto sonido vivo\Proyecto_sonido_vivo_backend"
.\mvnw.cmd spring-boot:run

# Terminal 3 — Frontend
cd "A:\Escritorio\proyecto sonido vivo\Proyecto_Sonido_vivo_frontend"
npm install
npm run dev
```

Espera a que MySQL esté en estado `healthy` o `running` y abre `http://localhost:5173` cuando Vite muestre la URL local. El frontend consume por defecto `http://localhost:8080`; para usar otra dirección, crea un archivo `.env` a partir de `.env.example` y ajusta `VITE_API_URL`.

Como alternativa, puedes ejecutar backend y MySQL con Docker desde `A:\Escritorio\proyecto sonido vivo\Proyecto_sonido_vivo_backend`:

```powershell
.\mvnw.cmd clean package
docker compose up --build
```

Mantén el frontend local con `npm run dev`. Detén los procesos locales con `Ctrl + C` y ejecuta `docker compose down` para apagar MySQL conservando sus datos (`docker compose down -v` también elimina la base de datos).

## Validación

```bash
npm test -- --run
npm run build
git diff --check
```

## Accesos de demostración

- Administrador: `admin@sonidovivo.cl` / `admin123`
- Vendedor: `vendedor@sonidovivo.cl` / `vendedor123`

Las cuentas cliente se crean desde Registro.

## Datos e imágenes

- Las imágenes se encuentran en `public/productos/`, con el ID del producto en minúsculas; por ejemplo, `GA001` usa `ga001.webp`.
- Para cerrar sesión o limpiar el carrito temporal, elimina las claves `sonidoVivo.*` en el almacenamiento local del navegador.