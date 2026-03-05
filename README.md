# Bloki Frontend

Frontend de la aplicación Bloki (Blockenfy) - Una aplicación moderna de React con TypeScript, Vite y Tailwind CSS.

## 🚀 Inicio rápido

### Requisitos previos

- **Node.js** (v18 o superior)
- **npm** (v9 o superior)
- **Docker** (opcional, para ejecutar con contenedores)

### Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd bloki-frontend
```

2. Instalar dependencias:
```bash
npm install
```

## 📝 Scripts disponibles

- **`npm run dev`** - Inicia el servidor de desarrollo en modo local
- **`npm run build`** - Compila el proyecto para producción
- **`npm run lint`** - Ejecuta ESLint para validar el código
- **`npm run preview`** - Previsualiza la compilación de producción localmente

## 🏃‍♂️ Ejecución del proyecto

### Desarrollo local

```bash
npm run dev
```

La aplicación se ejecutará en `http://localhost:5173` (puerto por defecto de Vite).

### Build para producción

```bash
npm run build
```

Esto genera una carpeta `dist/` con los archivos optimizados.

### Previsualizar build de producción

```bash
npm run preview
```

## 🐳 Ejecución con Docker

### Con Docker Compose

```bash
docker-compose up --build
```

La aplicación estará disponible en `http://localhost:3000`.

### Variables de entorno

En `docker-compose.yml` puedes configurar:

- `VITE_BACKEND_URL` - URL del backend (por defecto: `http://backend:3001`)
- `VITE_ANY_KEY` - Otra variable de entorno según sea necesario

### Build manualmente

```bash
docker build -t bloki-frontend .
docker run -p 3000:80 bloki-frontend
```

## 📁 Estructura de carpetas

```
bloki-frontend/
├── public/                 # Archivos estáticos públicos
├── src/                    # Código fuente principal
│   ├── App.tsx            # Componente raíz de la aplicación
│   ├── main.tsx           # Punto de entrada de React
│   ├── router.ts          # Configuración de rutas
│   ├── index.css          # Estilos globales
│   │
│   ├── assets/            # Activos (imágenes, fuentes, etc.)
│   │
│   ├── modules/           # Módulos y componentes funcionales
│   │   ├── common/        # Componentes reutilizables
│   │   │   ├── header/    # Encabezado de la aplicación
│   │   │   ├── icons/     # Iconos personalizados
│   │   │   ├── notification/  # Componente de notificaciones
│   │   │   └── table/     # Componente de tabla
│   │   ├── home/          # Módulo de página de inicio
│   │   └── themes/        # Gestión de temas
│   │       ├── components/  # Componente de selector de tema
│   │       └── context/     # Context de almacenamiento de tema
│   │
│   ├── services/          # Servicios y adaptadores
│   │   └── placeholder/   # Ejemplo de servicio
│   │       ├── adapter.ts # Adaptador de datos
│   │       └── index.ts   # Exportaciones
│   │
│   └── utils/             # Funciones utilitarias
│       ├── fetcher.ts     # Función para hacer peticiones HTTP
│       └── index.ts       # Exportaciones de utilidades
│
├── Dockerfile             # Configuración Docker
├── docker-compose.yml     # Orquestación de contenedores
├── vite.config.ts         # Configuración de Vite
├── tsconfig.json          # Configuración de TypeScript
├── tsconfig.app.json      # Configuración de TypeScript para la app
├── tsconfig.node.json     # Configuración de TypeScript para Node
├── eslint.config.js       # Configuración de ESLint
├── package.json           # Dependencias y scripts
└── README.md              # Este archivo
```

## 🛠️ Stack tecnológico

- **React** 19.2.0 - Librería UI
- **TypeScript** 5.9.3 - Tipado seguro
- **Vite** 8.0.0-beta - Bundler rápido
- **Tailwind CSS** 4.2.1 - Framework de estilos
- **DaisyUI** 5.5.19 - Componentes pre-diseñados
- **React Router** 7.13.1 - Enrutamiento
- **Zustand** 5.0.11 - Gestión de estado global
- **Lucide React** 0.577.0 - Librería de iconos
- **ESLint** 9.39.1 - Linter de código

## 📋 Convenciones de desarrollo

- Los componentes funcionales van en carpetas dentro de `modules/`
- Los servicios van en `services/`
- Las utilidades reutilizables van en `utils/`
- Los archivos de estilo se generan con **Tailwind CSS**
- Se utiliza **TypeScript** para todo el código
- El código debe pasar **ESLint** antes de ser commiteado

## 🔗 Variables de entorno

Crea un archivo `.env` en la raíz del proyecto (si es necesario):

```env
VITE_BACKEND_URL=http://localhost:3001
VITE_ANY_KEY=your_value
```

