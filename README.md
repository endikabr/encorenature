# Encore Nature · web

Web de Encore Nature, colectivo de techno y drum & bass de Bilbao. Se publica con GitHub Pages desde la rama `main`.

## Páginas
- `index.html`: inicio, con el carrusel de los Office Sets más escuchados.
- `office-sets/`: los Office Sets, con reproductor, buscador y "uno al azar".
- `nor-gara/`: quiénes somos.
- `dosierra/`: el dosier Encore Nature × Rumble Sound System, con los PDF en `dosier/`.

## Añadir un Office Set nuevo
En `office-sets/index.html`, busca `const SETS = [` y añade una línea al principio:

```
["ID", "095", "NOMBRE", "1:02:33"],
```

El ID es lo que va después de `watch?v=` en el enlace de YouTube. La portada del reproductor es la del último set (`assets/office/os094.jpg`); si no se cambia, el reproductor sale en negro y funciona igual. Para cambiarla, guarda la nueva como `assets/office/os095.jpg` y actualiza el `src` y el `data-for` de la imagen del reproductor. La portada de cualquier vídeo está en `https://i.ytimg.com/vi/ID/maxresdefault.jpg`.

## Cambiar los destacados del inicio
En `index.html`, cada destacado es un bloque `<li class="slide">`: cambia el enlace, el `data-id`, el nombre, el número, la duración y la imagen.

## Dominio
GitHub > Settings > Pages > Custom domain. En los DNS del dominio: cuatro registros A para `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) y un CNAME para `www` que apunte a `endikabr.github.io`. Después, marcar "Enforce HTTPS".

La fuente Anton se distribuye con licencia SIL Open Font License (`assets/fonts/OFL-Anton.txt`).
