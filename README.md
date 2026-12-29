# React Dashboard — Gestión de clientes

Dashboard administrativo responsive desarrollado con React, Vite y Tailwind CSS, orientado a la gestión de clientes y la visualización de estadísticas.

Proyecto desarrollado como parte de mi formación práctica en Desarrollo de Aplicaciones Web (DAW).

## Tecnologías utilizadas

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

## Funcionalidades

### Dashboard

- Visualización de estadísticas de ventas, pedidos, clientes y productos.
- Gráfico de evolución mensual de ventas.
- Listado de pedidos recientes.
- Menú lateral desplegable.
- Diseño adaptable a ordenador, tablet y móvil.

### Gestión de clientes

- Consulta de clientes mediante peticiones GET.
- Registro de nuevos clientes mediante POST.
- Eliminación de clientes mediante DELETE.
- Confirmación antes de eliminar un cliente.
- Persistencia de datos mediante un archivo JSON.
- Generación de identificadores únicos UUID.

### Buscador dinámico

- Búsqueda por nombre, email y teléfono.
- Filtrado de resultados en tiempo real.
- Búsqueda independiente de mayúsculas y minúsculas en nombres y correos.
- Contador de coincidencias.
- Aviso cuando no existen resultados.
- Gestión de clientes sin teléfono registrado.

## Instalación y ejecución

### Requisitos

- Node.js compatible con la versión de Vite del proyecto.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/Diro9807/React-dashboard.git
cd React-dashboard
```

### Instalar las dependencias

```bash
npm install
```

### Iniciar el servidor de desarrollo

```bash
npm run dev
```

Acceder desde el navegador a la dirección indicada por Vite, normalmente:

```text
http://localhost:5173
```

En Windows, si PowerShell bloquea la ejecución de scripts, se puede utilizar `npm.cmd` en lugar de `npm`.

## API local

La aplicación utiliza una API de desarrollo integrada en Vite mediante `api.js`, con persistencia de datos en `db.json`.

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/clientes | Obtener todos los clientes |
| POST | /api/clientes | Registrar un nuevo cliente |
| DELETE | /api/clientes | Eliminar un cliente por ID |

Esta API está diseñada con fines educativos y para su ejecución en un entorno local.

## Estructura del proyecto

```text
React-dashboard/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Clientes.jsx
│   │   ├── FormularioClientes.jsx
│   │   ├── RecentOrders.jsx
│   │   ├── SalesChart.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatCard.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── api.js
├── db.json
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Conocimientos aplicados

- Desarrollo de componentes reutilizables.
- Gestión del estado mediante useState.
- Efectos secundarios mediante useEffect.
- Comunicación entre componentes mediante props.
- Consumo de API mediante Fetch.
- Manipulación de arrays y objetos.
- Formularios controlados.
- Renderizado condicional.
- Diseño responsive con Tailwind CSS.
- Control de versiones mediante Git y GitHub.

## Estado del proyecto

Proyecto en desarrollo activo.

- [x] Dashboard administrativo.
- [x] Sidebar responsive.
- [x] API local y persistencia de datos.
- [x] Registro y listado de clientes.
- [x] Eliminación de clientes.
- [x] Buscador dinámico.
- [x] Contador de resultados y avisos.
- [ ] Próximas funcionalidades.

## Autor

**Jordi — Desarrollador de Aplicaciones Web en formación**

[GitHub — Diro9807](https://github.com/Diro9807)
