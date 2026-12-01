# Aula Segura · Guía interactiva de la Fase 3

Aplicación web en español para recorrer la guía de aprendizaje, la rúbrica y el laboratorio HTTP/HTTPS del curso Aplicaciones y Servicios Seguros, código 219029.

## Abrir la aplicación

Abre `index.html` en un navegador actual. No requiere instalación de dependencias, compilación, cuenta ni servidor de aplicación. Para compartirla, publícala en GitHub Pages siguiendo los pasos de abajo.

Incluye:

- Preparación del entorno: **una VM CyberOps Workstation por integrante**, reutilizada para ambas capturas.
- Explicación paso a paso de los cinco pasos de la guía y de las dos partes del laboratorio.
- Los mínimos de cinco vulnerabilidades, cinco recomendaciones y cinco controles por integrante.
- Comandos copiables que se adaptan al nombre de la interfaz de red.
- Seis preguntas del laboratorio con espacio para redactar respuestas propias.
- Criterios de la rúbrica, estructura del PDF, cronograma sugerido y enlaces a los tres documentos originales.
- Lista de avance, notas y respuestas con guardado automático en el navegador.
- Texto de 18, 20 o 22 píxeles, tema claro u oscuro, navegación por teclado y diseño adaptable a teléfonos.

## Publicar en GitHub Pages

1. Crea un repositorio en tu cuenta de GitHub, o utiliza uno en el que tengas permisos para configurar Pages.
2. Sube el contenido de esta carpeta a la raíz del repositorio. `index.html` debe quedar en la raíz, junto a `assets`, `.nojekyll`, el plan y los tres PDF. Conserva los nombres de los PDF para que funcionen los enlaces. Si la interfaz web de subida no incluye `.nojekyll`, créalo como un archivo vacío desde el repositorio o súbelo con Git.
3. Confirma los cambios en la rama `main` (o identifica la rama en la que subiste los archivos).
4. En el repositorio abre **Settings → Pages**.
5. En **Build and deployment → Source**, selecciona **Deploy from a branch**.
6. Selecciona tu rama y la carpeta **/(root)**. Guarda la configuración.
7. Espera a que GitHub termine la publicación. La sección Pages mostrará la URL del sitio; para un repositorio de proyecto suele ser `https://TU_USUARIO.github.io/TU_REPOSITORIO/`.
8. Visita esa URL y comprueba los tres enlaces a los PDF. Las actualizaciones se publican al enviar cambios a la rama configurada.

No necesitas una máquina virtual para alojar esta web: GitHub Pages sirve sus archivos estáticos. La VM CyberOps es únicamente el entorno del laboratorio académico.

La disponibilidad de Pages depende de tu cuenta y de la visibilidad del repositorio. Consulta la [documentación oficial de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site). Los pasos de rama y carpeta siguen la [configuración oficial del origen de publicación](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Estructura

```text
index.html               Entrada de la aplicación
assets/
  styles.css             Diseño, temas y adaptación a pantallas
  content.js             Contenido académico y referencias a páginas
  app.js                 Navegación, búsqueda y avance personal
  favicon.svg            Icono de la aplicación
.nojekyll                Sitio estático sin procesamiento Jekyll
PLAN_FASE_3.md            Plan de trabajo original
README.md                Uso y publicación
*.pdf                    Los tres documentos originales
tests/
  browser.html           Comprobaciones funcionales en navegador
  run-browser-checks.ps1  Ejecutor opcional para Chrome en Windows
```

Todas las rutas de recursos son relativas. La navegación usa fragmentos (`#laboratorio/http`, por ejemplo), por lo que funciona dentro de la subcarpeta de un repositorio de GitHub Pages y al recargar una sección. No hay rutas que requieran reescritura en el servidor.

## Datos guardados

Las tareas, notas, respuestas, grupo y preferencias se guardan en `localStorage`, bajo la clave `aula-segura-fase3-v1`. Son datos personales de ese navegador y origen; no se sincronizan con otros integrantes. La aplicación no envía esas respuestas a un servidor.

Si abres el archivo localmente y luego visitas la versión de GitHub Pages, cada origen tendrá su propio avance. Los datos se conservan en el navegador y no se sincronizan entre equipos.

Si el navegador bloquea el almacenamiento, la aplicación sigue funcionando y conserva los cambios solo durante la sesión. La sección de recursos permite borrar el avance mediante una confirmación explícita.

## Contenido y límites

El contenido se basa en los tres PDF de esta carpeta. Las páginas de origen se enlazan desde los pasos. El cronograma es una propuesta del plan, distinguida de los requisitos de la actividad.

El caso completo de TecnoSYS y los hallazgos de la fase 2 deben recuperarse del curso. La aplicación no inventa hallazgos, CVE ni resultados del laboratorio, ni responde las preguntas en nombre del estudiante. Las respuestas redactadas en la aplicación deben revisarse e integrarse con las evidencias al informe académico final.

La fecha de cierre indicada por los documentos es el **21 de diciembre de 2026**; la hora exacta debe comprobarse en el campus. El archivo de entrega exigido es `fase 3 - grupo_xx.pdf`.

## Verificación

La página `tests/browser.html` ejecuta comprobaciones de navegación, pasos, comandos, preferencias de lectura, notas, preguntas y presentación sin desbordamiento horizontal. Usa un iframe con datos de prueba propios para no alterar el avance guardado en la aplicación principal.

Para ejecutarla, sirve esta carpeta desde un servidor estático y abre `tests/browser.html`. Comprueba además la lectura visual y la apertura de los tres PDF. No se requieren paquetes de JavaScript para ejecutar la aplicación.

La versión actual se revisó mediante comprobaciones de sintaxis JavaScript y referencias a archivos. La suite de navegador se actualizó para esta interfaz y queda pendiente de ejecutarse de nuevo.
