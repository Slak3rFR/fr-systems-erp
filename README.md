# FR Systems ERP

Base inicial del ERP de FR Systems con React, Vite, TailwindCSS y Firebase.

## Roadmap

- Sprint 1: arquitectura, login, Firebase, sidebar, dashboard y multiempresa.
- Sprint 2: empresas, usuarios y roles.
- Sprint 3: productos.
- Sprint 4: ventas.
- Sprint 5: pedidos.
- Sprint 6: clientes.
- Sprint 7: reportes.
- Sprint 8: configuracion.

## Branches previstas

- `main`
- `develop`
- `feature/dashboard`
- `feature/auth`
- `feature/sales`
- `feature/orders`

## Instalacion

```bash
npm install
npm run dev
```

Crear un archivo `.env` tomando como base `.env.example` y completar las credenciales de Firebase.

## Arquitectura

- `components`: UI reutilizable.
- `contexts`: estado global por dominio.
- `hooks`: acceso controlado a contexts y logica reusable.
- `layouts`: estructuras de pantalla.
- `pages`: vistas de rutas.
- `routes`: definicion de navegacion.
- `services`: integracion externa, incluyendo Firebase.
- `utils`: helpers transversales.
