# Cuadernos de Fútbol

Web tipo blog/revista deportiva creada con React + Vite para publicar artículos de análisis y opinión de fútbol en español.

## Qué incluye

- Inicio con hero editorial, artículo destacado y artículos recientes.
- Página de artículos con búsqueda por título, resumen, categoría y contenido.
- Filtros por categoría.
- Página individual para cada artículo con diseño cómodo de lectura.
- Botones para compartir en X/Twitter, LinkedIn y WhatsApp.
- Páginas Sobre mí y Contacto.
- Newsletter visual lista para conectar más adelante.
- Artículos en Markdown para publicar sin tocar componentes React.
- Imágenes destacadas locales en `public/images`.

## Instalar dependencias

```bash
npm install
```

## Correr la web localmente

```bash
npm run dev
```

Vite mostrará una URL local, normalmente:

```bash
http://localhost:5173
```

## Crear versión de producción

```bash
npm run build
```

Para revisar la versión compilada:

```bash
npm run preview
```

## Agregar un nuevo artículo

1. Crea un archivo Markdown dentro de `src/content/articles`.
2. Usa un nombre simple, por ejemplo `mi-nuevo-articulo.md`.
3. Copia esta estructura:

```markdown
---
title: "Mi nuevo artículo"
slug: "mi-nuevo-articulo"
date: "2026-06-23"
category: "Táctica"
excerpt: "Resumen corto del artículo para mostrar en tarjetas y SEO."
coverImage: "/images/mi-imagen.png"
featured: "false"
---

Aquí empieza el contenido completo del artículo.

## Un subtítulo

Puedes escribir párrafos, listas, citas y secciones usando Markdown.
```

Campos disponibles:

- `title`: título visible del artículo.
- `slug`: URL del artículo. Ejemplo: `/articulos/mi-nuevo-articulo`.
- `date`: fecha en formato `AAAA-MM-DD`.
- `category`: categoría para filtros. Ejemplos: `Táctica`, `Opinión`, `Jugadores`.
- `excerpt`: resumen corto para tarjetas y meta description.
- `coverImage`: ruta de imagen destacada. Guarda imágenes en `public/images`.
- `featured`: usa `"true"` si quieres que aparezca como destacado en Home.

## Cambiar nombre, logo, autor y redes

Edita `src/data/site.js`.

Ahí puedes cambiar:

- Nombre del sitio.
- Frase principal.
- Descripción SEO.
- Nombre del autor.
- Biografía.
- Email.
- Enlaces a X/Twitter, LinkedIn y WhatsApp.

El logo actual es tipográfico con un icono circular. Si quieres cambiarlo, edita el componente `src/components/Layout.jsx`.

## Cambiar colores y estilo visual

Los colores principales están al inicio de `src/index.css`:

```css
:root {
  --ink: #101820;
  --paper: #f6f3ec;
  --navy: #07111f;
  --gold: #c9a24f;
}
```

Puedes ajustar esos valores para cambiar la identidad visual sin tocar la estructura.

## Imágenes destacadas

Las imágenes están en `public/images`.

Para usar una nueva imagen:

1. Copia la imagen a `public/images`.
2. En el Markdown del artículo, usa:

```markdown
coverImage: "/images/nombre-de-la-imagen.png"
```

## Panel de administración

No se agregó un panel admin todavía porque el sitio es estático y guardar artículos desde un formulario requeriría backend, autenticación o integración con un CMS.

La estructura está lista para crecer hacia ese camino:

- Los artículos ya están desacoplados en `src/content/articles`.
- Los campos editoriales ya están normalizados.
- Se puede sumar después un CMS como Decap CMS, Sanity, Contentful o un backend propio.

## Comandos útiles

```bash
npm run dev
npm run build
npm run preview
npm run lint
```
