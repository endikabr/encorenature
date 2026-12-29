# Encore Nature · web

Web de Encore Nature, colectivo y marca cultural de música electrónica del Gran Bilbao. Se publica con GitHub Pages desde la rama `main`: cada cambio que se guarda aquí sale en la web en uno o dos minutos.

## Páginas
- `index.html`: la portada, que son las siete primeras páginas de la guía de identidad.
- `office-sets/index.html`: las más escuchadas, el reproductor y la lista con todas las sesiones.
- `dosierra/index.html`: la propuesta de Encore Nature × Rumble Sound System. Los PDF están en `dosier/`.
- `nor-gara/index.html`: solo lleva a "Quiénes somos", en la portada, para que los enlaces antiguos sigan funcionando.

Las tres primeras terminan con los mismos tres botones: Office Sets, Propuesta e Inicio. En toda la web, lo que se pulsa lleva flecha o triángulo, o va subrayado; lo demás es para leer.

El aspecto está en `assets/guia.css`; el idioma y la cabecera, en `assets/web.js`; las sesiones, en `assets/sets.js`.

## Cambiar un texto (desde el iPad o el móvil, en Safari)
1. Entra en el archivo de la página y pulsa el lápiz (Edit this file).
2. Busca el texto (con teclado, Cmd+F dentro del editor) y cámbialo. Casi todo está dos veces: lo que va con `lang="eu"` es euskera y lo que va con `lang="es"`, castellano. Cambia los dos.
3. Pulsa **Commit changes** y confirma.
4. En uno o dos minutos está en la web. Si no ves el cambio, recarga o ábrela en una pestaña privada.

En la portada verás `<br class="g">` en medio de las frases en castellano: son los saltos de línea de la guía y solo se notan en ordenador. Si cambias un párrafo, puedes quitarlos.

## Cambiar una foto
Están en `assets/guia/` (las de la guía y las del Rumble) y en `assets/fotos/` (mercado, parches y Sastraka). El banner de Office Sets es `assets/encore_banner.jpg`. Sube la nueva con **Add file > Upload files** y el mismo nombre que la anterior, y la sustituye.

## Cambiar colores
Están al principio de `assets/guia.css`, en `:root`: `--verde` y `--oscuro`. Se cambian una vez y valen para toda la web. El color de la barra del móvil va aparte, en `theme-color`, al principio de `index.html`.

## Añadir un Office Set nuevo
En `assets/sets.js`, añade una línea al principio de la lista:

```
["ID", "095", "NOMBRE", "1:02:33"],
```

El ID es lo que va después de `watch?v=` en el enlace de YouTube. El reproductor enseña la portada de la última sesión: súbela como `assets/office/os095.jpg` (la de cualquier vídeo está en `https://i.ytimg.com/vi/ID/maxresdefault.jpg`). Si falta, sale el fondo oscuro y funciona igual.

Después cambia el total en `assets/web.js`, en la línea `const SAIOAK = 93;`, y se actualiza en toda la web.

## Cambiar las más escuchadas
En `office-sets/index.html`, cada una es un bloque `<li>` dentro de `id="rail"`: cambia el enlace, el `data-id`, el nombre, el número, la duración y la imagen.

## Ver los cambios al momento (en el portátil)
Clona el repositorio y abre `index.html` en el navegador. Edita con cualquier editor y, al guardar y recargar, ves el cambio; con la extensión Live Server de VS Code se recarga sola. Cuando esté como queréis, commit y push.

## Si algo se rompe
GitHub guarda todas las versiones: en la lista de cambios (Commits) o en el historial de cada archivo (History) se puede ver y recuperar cualquier versión anterior.

## Que otra persona pueda editar
Settings > Collaborators > Add people, con su usuario de GitHub.

## Dominio
La web vive en https://encorenature.eus. El archivo `CNAME` le dice a GitHub qué dominio usar: no lo borres. El dominio está en cdmon, y sus DNS llevan cuatro registros A para `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) y un CNAME de `www` a `endikabr.github.io`.

La letra es Outfit, libre (SIL Open Font License, `assets/fonts/OFL-Outfit.txt`).
