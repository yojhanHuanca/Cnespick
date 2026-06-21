# Cnespick

Cnespick es una aplicacion web de cartelera de cine desarrollada con React, TypeScript, Vite, Tailwind CSS y shadcn/ui. El proyecto permite visualizar peliculas destacadas, revisar la cartelera completa y acceder al detalle de cada pelicula.

## Tecnologias utilizadas

- React 19
- TypeScript
- Vite
- React Router
- TanStack React Query
- Axios
- Tailwind CSS 4
- shadcn/ui
- Radix UI
- Lucide React

## Funcionalidades

- Pagina de inicio con hero visual y peliculas destacadas.
- Cartelera con listado de peliculas.
- Tarjetas reutilizables para mostrar informacion de cada pelicula.
- Pagina de detalle por pelicula.
- Navegacion con rutas configuradas.
- Layout compartido con Navbar y Footer.
- Componentes UI reutilizables basados en shadcn/ui.
- Cliente HTTP centralizado con Axios.

## Arquitectura del proyecto

```txt
src/
├── components/
│   ├── layout/       # Navbar, Footer y layout principal
│   ├── movies/       # Componentes propios del dominio peliculas
│   └── ui/           # Componentes base de shadcn/ui
├── data/             # Datos mock de peliculas
├── lib/              # Utilidades compartidas
├── pages/            # Paginas asociadas a rutas
├── routes/           # Configuracion de React Router
├── services/         # Cliente HTTP y servicios
└── types/            # Tipos TypeScript compartidos
```

## Instalacion y ejecucion

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar en modo desarrollo:

```bash
npm run dev
```

3. Abrir en el navegador:

```txt
http://127.0.0.1:5173
```

## Scripts disponibles

```bash
npm run dev
```

Ejecuta el servidor de desarrollo.

```bash
npm run build
```

Genera la version de produccion.

```bash
npm run lint
```

Ejecuta ESLint para validar el codigo.

```bash
npm run preview
```

Sirve localmente la version generada en `dist`.

## Evidencias del desarrollo

### Instalacion de shadcn/ui

![Instalacion de shadcn](docs/01-install-shadcn.png)

### Configuracion de rutas

![Configuracion de rutas](docs/02-configuacion_rutas.png)

### Navbar y Footer

![Navbar y Footer](docs/03-NavbaryFooter.png)

## Capturas de la aplicacion

### Home Page

![Home Page](docs/04-homePage.png)

### Cartelera de peliculas

![Cartelera de peliculas](docs/04-1-home-pelucula.png)

### Detalle de pelicula

![Detalle de pelicula](docs/04-2-homedetalle-pelucula.png)

## Rutas principales

| Ruta | Descripcion |
| --- | --- |
| `/` | Pagina principal |
| `/movies` | Listado de peliculas |
| `/movies/:movieId` | Detalle de una pelicula |
| `*` | Pagina no encontrada |

## Verificacion

El proyecto fue validado con:

```bash
npm run lint
npm run build
```

Ambos comandos se ejecutaron correctamente.

## Autor

Proyecto desarrollado para entrega academica.
