# Portafolio · Jorge Del Río

Sitio web de portafolio profesional para Jorge Del Río, Chef de Partie especializado en Garde Manger (Cuarto Frío), pescados y fusión Nikkei. Diseño "Editorial Noir": página única con hero a pantalla completa, perfil, especialidades, galería de platos, trayectoria y contacto.

**Sitio en producción:** [portafolio-jdr.netlify.app](https://portafolio-jdr.netlify.app)

## Stack

Sitio estático, sin build ni dependencias: HTML, CSS y JavaScript vanilla.

```
index.html      Estructura de la página
styles.css      Estilos (diseño responsive, tema oscuro)
js/i18n.js      Diccionario y lógica de idiomas (ES/EN/FR)
js/lightbox.js  Galería con zoom al hacer clic
js/nav.js       Menú móvil (hamburguesa)
assets/         Fotografías de platos
netlify.toml    Configuración de despliegue
```

## Funcionalidades

- **Idiomas**: selector ES (por defecto) / EN / FR sin recarga de página, con persistencia en `localStorage`.
- **Galería**: al hacer clic en una foto se abre en grande; un segundo clic hace zoom y permite desplazar la imagen.
- **Responsive**: adaptado a escritorio, tablet y móvil, con menú de navegación propio para pantallas pequeñas.

## Desarrollo local

No requiere instalación. Basta con servir la carpeta con cualquier servidor estático, por ejemplo:

```bash
npx serve .
```

## Despliegue

Desplegado en [Netlify](https://www.netlify.com) mediante integración continua con GitHub: cada push a `main` publica automáticamente en [portafolio-jdr.netlify.app](https://portafolio-jdr.netlify.app). El archivo `netlify.toml` define el directorio de publicación (`.`) y no requiere comando de build.
