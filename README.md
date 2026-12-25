# Encore Nature · web

Web de Encore Nature, colectivo de techno y drum & bass de Bilbao. Se publica con GitHub Pages desde la rama `main`: cada cambio que se guarda aquí sale en la web en uno o dos minutos.

## Páginas
- `index.html`: inicio, con el carrusel de los Office Sets más escuchados y las fotos de las fiestas.
- `office-sets/index.html`: los Office Sets, con reproductor, buscador y "uno al azar".
- `nor-gara/index.html`: quiénes somos.
- `dosierra/index.html`: el dosier Encore Nature × Rumble Sound System, con los PDF en `dosier/`.

## Cambiar un texto (desde el iPad o el móvil, en Safari)
1. Entra en el archivo de la página y pulsa el lápiz (Edit this file).
2. Busca el texto (con teclado, Cmd+F dentro del editor) y cámbialo. Casi todo está dos veces: lo que va con `lang="eu"` es euskera y lo que va con `lang="es"`, castellano. Cambia los dos.
3. Pulsa **Commit changes** y confirma.
4. En uno o dos minutos está en la web. Si no ves el cambio, recarga o ábrela en una pestaña privada.

## Cambiar una foto
Las fotos están en `assets/fotos/`. Sube la nueva con **Add file > Upload files**: si tiene el mismo nombre que la anterior (por ejemplo `merkatua.jpg`), la sustituye en todas las páginas. Si tiene otro nombre, busca el de la anterior en la página y cámbialo por el nuevo.

## Cambiar colores
Están al principio de cada página, dentro de `<style>`: `--green` (el verde de la cinta), `--wall` (el fondo) e `--ink` (el negro). Cada página lleva su copia, así que un cambio de color hay que hacerlo en las cuatro.

## Ver los cambios al momento (en el portátil)
Clona el repositorio y abre `index.html` en el navegador. Edita con cualquier editor y, al guardar y recargar, ves el cambio; con la extensión Live Server de VS Code se recarga sola. Cuando esté como queréis, commit y push.

## Si algo se rompe
GitHub guarda todas las versiones: en la lista de cambios (Commits) o en el historial de cada archivo (History) se puede ver y recuperar cualquier versión anterior.

## Que otra persona pueda editar
Settings > Collaborators > Add people, con su usuario de GitHub.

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

La fuente Goldman (sustituye a Mode VF, la del manual, que es de pago) se distribuye con licencia SIL Open Font License (`assets/fonts/OFL-Goldman.txt`).
