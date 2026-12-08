# Estadística Aplicada · cuaderno de seguimiento

Web estática (HTML + CSS + JS, sin compilar ni instalar nada) para seguir la materia Estadística Aplicada (UNLaM):

- **13 unidades**, cada una con su color, pictograma y la pregunta que responde (agrupadas de forma sutil según el parcial en que entran). Cada una tiene: la idea, teoría, fórmulas con cada símbolo explicado, paso a paso para el parcial, ejercicios resueltos con gráfico de la distribución, errores comunes, autoevaluación y checklist de temas.
- **Simulacros**: modelos de parcial resueltos con cronómetro (tiempo total y por ejercicio, resoluciones bloqueadas hasta entregar, historial de intentos). También podés abrir un PDF o foto de un parcial propio y usar el mismo cronómetro.
- **Herramientas**: calculadora de p-valor y valores críticos (Z, t, χ², F) con gráfico, y un árbol "¿Qué prueba uso?".
- **Hoja de fórmulas** estilo cuaderno (como el formulario de PyE), para leer en la web o bajar en PDF (`assets/pdf/`). Si cambiás `formulario.js`, abrí `formulario.html` e imprimí a PDF con fondo activado para regenerarlo.
- Modo claro/oscuro. El progreso se guarda en el navegador (localStorage) y se puede exportar/importar desde el pie de página.

Todo funciona sin conexión a internet: las fuentes y KaTeX están incluidos en `assets/vendor/`.

## Subirla a GitHub Pages

1. En GitHub, creá un repositorio nuevo (por ejemplo `estadistica-aplicada`). Puede ser público; si es privado, Pages necesita una cuenta paga.
2. En el repositorio vacío, tocá **"uploading an existing file"**, arrastrá **todo el contenido** de esta carpeta (el `index.html` tiene que quedar en la raíz, no dentro de otra carpeta) y tocá **Commit changes**.
   - Incluí también el archivo `.nojekyll` (en Mac/Linux es oculto; si no lo ves, no pasa nada grave).
3. Andá a **Settings → Pages**. En *Build and deployment*, elegí **Source: Deploy from a branch**, rama **main** y carpeta **/ (root)**. Guardá.
4. En uno o dos minutos la web queda en `https://TU-USUARIO.github.io/estadistica-aplicada/`.

Para probarla en tu compu antes de subirla, abrí `index.html` con doble clic.

## Agregar modelos de parcial resueltos

La web no tiene servidor, así que no puede llamar a Claude. Mandá el parcial (PDF o fotos) en el hilo del proyecto y vuelve resuelto dentro de `assets/js/modelos.js`. Reemplazás ese archivo en GitHub (Add file → Upload files) y aparece en Simulacros.

## Estructura

```
index.html
assets/css/styles.css      estilos (paleta cálida, modo oscuro)
assets/js/stats.js         distribuciones Z, t, χ², F y gráficos
assets/js/content-p1.js    unidades del Parcial 1
assets/js/content-p2.js    unidades del Parcial 2
assets/js/modelos.js       modelos de parcial resueltos
assets/js/unit-meta.js     color, pictograma y pregunta de cada unidad
assets/js/app.js           navegación, progreso, cronómetro
assets/vendor/             KaTeX y fuentes (licencias MIT / OFL)
```
