MI GARAJE - PUBLICACIÓN EN GITHUB PAGES

1. Crea un repositorio en GitHub.
2. Sube el contenido de este ZIP directamente a la raíz del repositorio (index.html debe quedar en la raíz).
3. En Settings > Pages, selecciona Deploy from a branch.
4. Selecciona la rama principal y la carpeta /(root), y guarda.
5. Espera a que GitHub Pages publique la aplicación.

La aplicación es estática y guarda los datos localmente en el navegador/dispositivo mediante IndexedDB. Publicarla en GitHub Pages no sincroniza los datos entre dispositivos. Descarga copias de seguridad periódicas y guárdalas fuera del dispositivo.

IMPORTANTE: si el repositorio es de proyecto (usuario.github.io/nombre-repo/), los archivos y recursos de esta versión usan rutas relativas. Si ya tenías una instalación con datos locales, no borres los datos del navegador. La base local se conserva mientras no borres los datos del sitio.
