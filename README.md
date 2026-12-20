# Gimnasio Integral Guatiquía

Portal institucional construido con Vue 3 y Vite. La navegación utiliza Vue
Router en modo history; la interfaz incluye Bootstrap 5 y BootstrapVue Next.

## Requisitos

- Node.js `20.19+` o `22.12+` (Netlify está configurado para usar Node 22).
- npm, incluido con Node.js.

Comprueba las versiones instaladas:

```sh
node --version
npm --version
```

## Instalación y desarrollo local

Desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Vite muestra la dirección local en la terminal. La configuración actual usa
`http://127.0.0.1:8080`; si el puerto está ocupado, Vite seleccionará otro
disponible.

`npm run serve` también inicia el servidor de desarrollo como alias de Vite.

## Comprobaciones y compilación

```sh
npm run lint
npm run build
npm run preview
```

- `lint` revisa el código fuente con ESLint.
- `build` genera la versión de producción en `dist/`.
- `preview` sirve localmente la compilación para comprobarla antes de publicar.

No edites manualmente `dist/`: se vuelve a generar con cada compilación.

## Configuración de Vite

La configuración del servidor de desarrollo está en
[`vite.config.js`](vite.config.js). Allí se definen el plugin de Vue, el host y
el puerto local.

Las rutas de la aplicación están en `src/router/index.js` y usan el modo
history de Vue Router. Por eso el alojamiento debe devolver `index.html` para
las rutas de la aplicación cuando se abren directamente.

## Publicación en Netlify

El archivo [`netlify.toml`](netlify.toml) ya configura:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node.js:** versión 22
- **SPA fallback:** las rutas de Vue Router se redirigen a `index.html`, evitando
  errores 404 al recargar páginas como `/colegio/8` o `/plataformas`.

Para desplegar:

1. En Netlify, crea un sitio nuevo importando el repositorio de GitHub
   `mrcamssys/GIG`.
2. Selecciona la rama `main`.
3. Deja que Netlify lea `netlify.toml`. Si solicita los valores manualmente,
   usa `npm run build` como comando de compilación y `dist` como directorio de
   publicación.
4. Inicia el despliegue. Los siguientes cambios enviados a `main` activarán
   nuevas compilaciones.

No configures un directorio base distinto: el proyecto se compila desde la raíz
del repositorio.
