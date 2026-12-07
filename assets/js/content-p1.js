/* =========================================================================
   CONTENIDO · PARCIAL 1
   Para editar: cada unidad es un objeto. Los textos admiten HTML y fórmulas
   LaTeX entre \( ... \) (en línea) o \[ ... \] (en bloque).
   ========================================================================= */
(function () {
const R = String.raw;
window.UNITS = window.UNITS || [];
window.UNITS.push(

/* ---------------------------------------------------------------- U01 */
{
  id: 'u01', parcial: 1, n: '01',
  titulo: 'Introducción, muestreo y variables',
  bajada: 'Población, muestra, ciclo estadístico, técnicas de muestreo, tipos de variables y qué gráfico usar con cada una.',
  tiempo: '40 min',
  temas: [
    'Distingo población, muestra, variable y unidad de análisis',
    'Conozco las 4 etapas del ciclo estadístico',
    'Sé explicar los 4 muestreos probabilísticos',
    'Clasifico variables (nominal, ordinal, discreta, continua)',
    'Armo una tabla de frecuencias completa (nᵢ, fᵢ, Nᵢ, Fᵢ)',
    'Elijo el gráfico correcto según el tipo de variable',
  ],
  idea: R`
    <p>La estadística es una herramienta para <strong>modelar la realidad a partir de datos</strong>. Casi nunca podemos mirar a todos los individuos que nos interesan (la <strong>población</strong>), así que miramos a unos pocos (la <strong>muestra</strong>) y desde ahí sacamos conclusiones con un grado de confianza.</p>
    <p>Esta unidad es el vocabulario de toda la materia. Si confundís una variable discreta con una continua, o una nominal con una ordinal, elegís mal el gráfico y después la prueba. En la cursada se insistió en que <em>la clasificación de variables entra seguro</em>.</p>`,
  teoria: R`
    <h4>Conceptos clave</h4>
    <ul>
      <li><strong>Población:</strong> conjunto total de individuos o unidades de análisis del estudio.</li>
      <li><strong>Muestra:</strong> subconjunto de la población. Tiene que ser <em>representativa</em> para que lo que concluyas valga para la población.</li>
      <li><strong>Unidad de análisis:</strong> cada elemento sobre el que se mide (una persona, una pieza, un servidor).</li>
      <li><strong>Variable:</strong> la característica que se registra en cada unidad.</li>
      <li><strong>Parámetro vs. estadístico:</strong> el parámetro describe a la población (\(\mu, \sigma, p\)) y casi siempre es desconocido; el estadístico se calcula con la muestra (\(\bar x, S, \hat p\)) y sirve para estimarlo.</li>
    </ul>
    <h4>Ciclo estadístico</h4>
    <p><strong>Muestreo → Descriptiva → Inferencia → Predicción.</strong> Primero obtenés los datos, después los ordenás y resumís (tablas, gráficos, medidas), después sacás conclusiones sobre la población (estimación y ensayos) y por último usás el modelo para predecir.</p>
    <h4>Técnicas de muestreo</h4>
    <p>Las <strong>probabilísticas</strong> (al azar) permiten generalizar. Las no probabilísticas usan criterios subjetivos y no.</p>
    <div class="tbl-wrap"><table class="data lite">
      <tr><th>Técnica</th><th>Cómo se hace</th><th>Cuándo conviene</th></tr>
      <tr><td>Aleatorio simple</td><td style="text-align:left;white-space:normal">Todos tienen la misma probabilidad de ser elegidos (sorteo).</td><td style="text-align:left;white-space:normal">Población homogénea y listada.</td></tr>
      <tr><td>Sistemático</td><td style="text-align:left;white-space:normal">Se elige uno al azar entre los primeros \(k = N/n\) y después cada \(k\).</td><td style="text-align:left;white-space:normal">Listas ordenadas sin patrones periódicos.</td></tr>
      <tr><td>Estratificado</td><td style="text-align:left;white-space:normal">Se divide en estratos homogéneos y se elige de cada uno en proporción a su tamaño: \(n_h = n \cdot N_h / N\).</td><td style="text-align:left;white-space:normal">Grupos internos muy distintos entre sí.</td></tr>
      <tr><td>Conglomerados</td><td style="text-align:left;white-space:normal">Se eligen grupos enteros al azar (escuelas, manzanas) y se mide a todos.</td><td style="text-align:left;white-space:normal">Población dispersa geográficamente.</td></tr>
    </table></div>
    <h4>Tipos de variables</h4>
    <div class="tbl-wrap"><table class="data lite">
      <tr><th>Tipo</th><th>Subtipo</th><th>Ejemplo</th><th>Gráfico</th></tr>
      <tr><td>Cualitativa</td><td>Nominal (sin orden)</td><td>Marca, color, SO</td><td>Barras, torta</td></tr>
      <tr><td>Cualitativa</td><td>Ordinal (con orden)</td><td>Satisfacción, talle</td><td>Barras</td></tr>
      <tr><td>Cuantitativa</td><td>Discreta (se cuenta)</td><td>Cantidad de hijos, fallas</td><td>Bastones / barras separadas</td></tr>
      <tr><td>Cuantitativa</td><td>Continua (se mide)</td><td>Peso, tiempo, temperatura</td><td>Histograma, boxplot, tallo y hoja</td></tr>
    </table></div>
    <p><strong>Truco para discreta vs. continua:</strong> si la respuesta sale de <em>contar</em> es discreta; si sale de <em>medir</em> con un instrumento es continua (aunque la redondees).</p>
    <h4>Gráficos</h4>
    <ul>
      <li><strong>Barras y torta:</strong> la altura (o el ángulo) es la frecuencia. Barras separadas porque las categorías no son contiguas.</li>
      <li><strong>Histograma:</strong> barras pegadas; el <em>área</em> de cada rectángulo es proporcional a la frecuencia relativa. Si las clases tienen distinto ancho, la altura es la densidad.</li>
      <li><strong>Tallo y hoja:</strong> conserva los datos originales y muestra forma, dispersión y valores alejados.</li>
    </ul>`,
  formulas: [
    { nombre: 'Frecuencias', tex: R`f_i = \frac{n_i}{n} \qquad N_i = \sum_{j \le i} n_j \qquad F_i = \frac{N_i}{n}`,
      simbolos: [['nᵢ', 'Frecuencia absoluta: cuántos datos caen en la clase i.'], ['fᵢ', 'Frecuencia relativa. Todas suman 1.'], ['Nᵢ', 'Absoluta acumulada. La última da n.'], ['Fᵢ', 'Relativa acumulada. La última da 1.']] },
    { nombre: 'Cantidad de clases (Sturges)', tex: R`k \approx \sqrt{n} \qquad k \approx 1 + 3{,}322\,\log_{10} n`,
      simbolos: [['k', 'Cantidad de intervalos del histograma.'], ['n', 'Cantidad de datos.']] },
    { nombre: 'Densidad (clases de distinto ancho)', tex: R`\text{densidad}_i = \frac{f_i}{\text{ancho de la clase } i}`,
      simbolos: [['densidad', 'Altura de la barra cuando los anchos difieren.']] },
    { nombre: 'Muestreo estratificado proporcional', tex: R`n_h = n \cdot \frac{N_h}{N}`,
      simbolos: [['N_h', 'Tamaño del estrato h en la población.'], ['n_h', 'Cuántos elegir de ese estrato.']] },
  ],
  receta: [
    R`<p><strong>Identificá la unidad de análisis</strong> (¿a quién se le mide algo?) y la <strong>población</strong>.</p>`,
    R`<p><strong>Para cada variable preguntate:</strong> ¿es un número con sentido aritmético? Si no, es cualitativa (¿tiene orden? ordinal : nominal). Si sí, ¿se cuenta o se mide? discreta : continua.</p>`,
    R`<p><strong>Tabla de frecuencias:</strong> nᵢ → fᵢ = nᵢ/n → Nᵢ (sumá hacia abajo) → Fᵢ = Nᵢ/n. <em>Control:</em> la última Nᵢ es n y la última Fᵢ es 1.</p>`,
    R`<p><strong>Leé la pregunta con cuidado:</strong> “a lo sumo k” = acumulada hasta k; “más de k” = 1 − F(k); “al menos k” = 1 − F(k−1).</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Clasificar y tabular', fuente: 'Repaso 1er parcial',
      enunciado: R`<p>a) Clasificá: marca de celular, cantidad de materias aprobadas, tiempo de carga de una página (s), nivel de satisfacción (bajo, medio, alto).</p><p>b) 20 familias: 0 hijos (4), 1 (7), 2 (5), 3 (3), 4 (1). Armá la tabla y decí qué proporción tiene a lo sumo 2 hijos.</p>`,
      pasos: [
        R`<p><strong>a)</strong> Marca: cualitativa nominal. Materias aprobadas: cuantitativa discreta. Tiempo de carga: cuantitativa continua. Satisfacción: cualitativa ordinal.</p>`,
        R`<div class="tbl-wrap"><table class="data"><tr><th>xᵢ</th><th>nᵢ</th><th>fᵢ</th><th>Nᵢ</th><th>Fᵢ</th></tr><tr><td>0</td><td>4</td><td>0,20</td><td>4</td><td>0,20</td></tr><tr><td>1</td><td>7</td><td>0,35</td><td>11</td><td>0,55</td></tr><tr class="hl"><td>2</td><td>5</td><td>0,25</td><td>16</td><td>0,80</td></tr><tr><td>3</td><td>3</td><td>0,15</td><td>19</td><td>0,95</td></tr><tr><td>4</td><td>1</td><td>0,05</td><td>20</td><td>1,00</td></tr></table></div>`,
        R`<p>“A lo sumo 2” es la acumulada hasta 2: <strong>F(2) = 0,80</strong>.</p>`,
      ],
      conclusion: R`El 80 % de las familias tiene a lo sumo 2 hijos. Como la variable es discreta, el gráfico es de barras separadas, no histograma.`,
    },
  ],
  errores: [
    'Llamar “continua” a una variable que se cuenta (cantidad de errores, de clientes).',
    'Hacer un histograma para una variable cualitativa o discreta con pocos valores.',
    'Olvidar el control de la tabla: la última Fᵢ tiene que dar exactamente 1.',
    'Confundir “a lo sumo” (≤) con “menos de” (<) en variables discretas.',
  ],
  quiz: [
    { q: '“Cantidad de llamadas que recibe un call center por hora” es una variable…', op: ['Cualitativa ordinal', 'Cuantitativa continua', 'Cuantitativa discreta', 'Cualitativa nominal'], ok: 2, exp: 'Sale de contar, así que es cuantitativa discreta.' },
    { q: 'Se divide la población en carreras y se elige de cada una en proporción a su tamaño. Es muestreo…', op: ['Sistemático', 'Estratificado', 'Por conglomerados', 'Aleatorio simple'], ok: 1, exp: 'Grupos homogéneos (estratos) y se toma de todos en proporción: estratificado.' },
    { q: 'En un histograma con clases de distinto ancho, la altura de cada barra es…', op: ['La frecuencia absoluta', 'La frecuencia acumulada', 'La densidad (fᵢ / ancho)', 'El punto medio'], ok: 2, exp: 'El área representa la frecuencia; si cambia el ancho, la altura tiene que ser la densidad.' },
  ],
},

/* ---------------------------------------------------------------- U02 */
{
  id: 'u02', parcial: 1, n: '02',
  titulo: 'Medidas resumen y boxplot',
  bajada: 'Posición, dispersión y forma. Cómo describir y comparar dos grupos a partir de un boxplot o de una salida de medidas resumen.',
  tiempo: '60 min',
  temas: [
    'Calculo media, mediana, moda y media α-podada',
    'Calculo varianza, desvío, rango, RI y MAD',
    'Sé qué medidas son robustas a atípicos y cuáles no',
    'Ubico cuartiles con la posición p(n+1)',
    'Calculo los límites de atípicos (Q1 − 1,5·RI; Q3 + 1,5·RI)',
    'Interpreto la asimetría (media vs. mediana, CA)',
    'Describo y comparo dos boxplots como pide el parcial',
  ],
  idea: R`
    <p>Un conjunto de datos se resume con tres preguntas: <strong>¿dónde está el centro?</strong> (posición), <strong>¿qué tan desparramados están?</strong> (dispersión) y <strong>¿qué forma tiene?</strong> (simetría, atípicos).</p>
    <p>La clave conceptual es la <strong>robustez</strong>: las medidas que necesitan ordenar los datos (mediana, cuartiles, RI, MAD) casi no se mueven con un valor atípico; las que usan todos los valores en una cuenta (media, varianza, desvío, rango) sí. Esto aparece siempre como el <em>ejercicio 1a del 1er parcial</em>: te dan un boxplot de dos grupos y tenés que describir y comparar.</p>`,
  teoria: R`
    <h4>Posición</h4>
    <ul>
      <li><strong>Media \(\bar x\):</strong> el promedio. Sensible a atípicos.</li>
      <li><strong>Mediana \(\tilde x\):</strong> el dato del medio con los datos ordenados. Robusta.</li>
      <li><strong>Moda:</strong> el valor más frecuente.</li>
      <li><strong>Media α-podada:</strong> se saca la parte entera de \(n\cdot\alpha\) datos de cada punta y se promedia el resto. Queda entre la media y la mediana.</li>
    </ul>
    <h4>Dispersión</h4>
    <ul>
      <li><strong>Rango</strong> = máx − mín. <strong>Varianza \(S^2\)</strong> y <strong>desvío \(S\)</strong>: sensibles a atípicos. La varianza queda en unidades al cuadrado; el desvío, en las mismas unidades que los datos.</li>
      <li><strong>Rango intercuartílico RI</strong> = Q3 − Q1: el ancho del 50 % central (el largo de la caja). Robusto.</li>
      <li><strong>MAD</strong>: la mediana de las distancias absolutas a la mediana. Robusto.</li>
    </ul>
    <h4>Forma</h4>
    <ul>
      <li>Media &gt; mediana → <strong>asimétrica a derecha</strong> (cola larga hacia valores grandes, CA &gt; 0).</li>
      <li>Media &lt; mediana → <strong>asimétrica a izquierda</strong> (CA &lt; 0).</li>
      <li>Media = mediana → simétrica (CA = 0). En clase se remarcó: <em>no existe la “casi simetría”</em>; si no son iguales, hablá de asimetría.</li>
    </ul>
    <h4>Cómo se lee un boxplot</h4>
    <p>La caja va de Q1 a Q3 y la línea interna es la mediana. Los bigotes llegan hasta el <strong>último dato que queda dentro</strong> de los límites \(Q_1 - 1{,}5\,RI\) y \(Q_3 + 1{,}5\,RI\). Lo que queda afuera se dibuja como punto (en InfoStat, un círculo): es <strong>atípico</strong>. Si la mediana está corrida hacia Q1 y el bigote derecho es largo, es asimétrica a derecha.</p>
    <div class="callout"><span class="meta">Checklist para comparar dos boxplots</span>
      <p>1) Tamaño de cada muestra. 2) Centro: ¿cuál tiene mayor mediana (o media)? 3) Dispersión: largo de la caja (RI) y de los bigotes. 4) Forma: posición de la mediana en la caja y media vs. mediana. 5) Atípicos: ¿hay? ¿en qué grupo? 6) Conclusión en el contexto: “el grupo A rinde más pero es más variable”.</p></div>`,
  formulas: [
    { nombre: 'Media y varianza muestral', tex: R`\bar{x} = \frac{1}{n}\sum x_i \qquad S^2 = \frac{\sum (x_i - \bar{x})^2}{n-1} = \frac{\sum x_i^2 - n\bar x^2}{n-1} \qquad S = \sqrt{S^2}`,
      simbolos: [['x̄', 'Media muestral.'], ['S²', 'Varianza muestral (se divide por n − 1).'], ['S', 'Desvío estándar, en las unidades de los datos.']] },
    { nombre: 'Cuartiles y rango intercuartílico', tex: R`\text{posición de } p:\; p\,(n+1) \qquad RI = Q_3 - Q_1 \qquad MAD = \text{mediana}\left(|x_i - \tilde{x}|\right)`,
      simbolos: [['p', 'Proporción del percentil (0,25 para Q1; 0,5 mediana; 0,75 Q3).'], ['RI', 'Largo de la caja del boxplot.'], ['MAD', 'Desvío absoluto mediano.']] },
    { nombre: 'Límites de atípicos', tex: R`L_I = Q_1 - 1{,}5\,RI \qquad L_S = Q_3 + 1{,}5\,RI`,
      simbolos: [['L_I, L_S', 'Fuera de estos límites el dato es atípico.']] },
    { nombre: 'Coeficiente de asimetría y CV', tex: R`CA = \frac{\sum (x_i - \bar{x})^3}{n\,S^3} \qquad CV = \frac{S}{\bar x}\cdot 100\%`,
      simbolos: [['CA', '0 simétrica; > 0 a derecha; < 0 a izquierda.'], ['CV', 'Coeficiente de variación: dispersión relativa (sirve para comparar variables en distinta escala). InfoStat lo muestra en el ANOVA.']] },
  ],
  receta: [
    R`<p><strong>Ordená los datos</strong> y anotá n. Todo lo robusto sale de los datos ordenados.</p>`,
    R`<p><strong>Posición:</strong> media (suma/n), mediana (posición 0,5(n+1)), podada si la piden.</p>`,
    R`<p><strong>Dispersión:</strong> S² y S; Q1 y Q3 por posición; RI; MAD si la piden.</p>`,
    R`<p><strong>Atípicos:</strong> calculá L_I y L_S y fijate qué datos quedan afuera. El bigote termina en el último dato adentro.</p>`,
    R`<p><strong>Forma:</strong> compará media y mediana. Escribí “asimétrica a derecha / izquierda”.</p>`,
    R`<p><strong>Concluí en palabras del problema</strong> comparando centro, dispersión, forma y atípicos.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Tiempos de respuesta de un servidor', fuente: 'Repaso 1er parcial · verificado',
      enunciado: R`<p>Tiempos (ms) ordenados: 12, 14, 15, 15, 17, 18, 19, 21, 22, 25, 41. Calculá media, mediana, media 0,1-podada, desvío, RI y MAD. ¿Hay atípicos? ¿Qué forma tiene?</p>`,
      pasos: [
        R`<p>n = 11, suma = 219 → <strong>x̄ = 19,91 ms</strong>. Mediana: posición 0,5·12 = 6 → <strong>18 ms</strong>.</p>`,
        R`<p>Podada 0,1: n·α = 1,1 → saco 1 dato de cada punta (12 y 41): 166/9 = <strong>18,44 ms</strong>.</p>`,
        R`<p>S² = 63,49 → <strong>S = 7,97 ms</strong>. Rango = 29.</p>`,
        R`<p>Q1: posición 0,25·12 = 3 → <strong>15</strong>. Q3: posición 9 → <strong>22</strong>. <strong>RI = 7</strong>.</p>`,
        R`<p>MAD: distancias a 18 ordenadas: 0, 1, 1, 3, 3, 3, 4, 4, 6, 7, 23 → mediana <strong>3 ms</strong>.</p>`,
        R`<p>Límites: 15 − 10,5 = 4,5 y 22 + 10,5 = 32,5. <strong>41 es atípico</strong>; el bigote superior llega a 25.</p>`,
        R`<p>Forma: x̄ = 19,91 &gt; mediana 18 (CA = 1,54) → <strong>asimétrica a derecha</strong>.</p>`,
      ],
      conclusion: R`Hay un atípico (41 ms) que infla la media y el desvío. Para describir el tiempo típico conviene la mediana (18 ms) y el RI (7 ms) o el MAD (3 ms). La distribución es asimétrica a derecha.`,
    },
  ],
  errores: [
    'Dividir por n en lugar de n − 1 en la varianza muestral.',
    'Hacer que el bigote llegue hasta el límite L_S: llega hasta el último DATO dentro del límite.',
    'Decir “aproximadamente simétrica”: en esta cátedra se habla de asimetría si media ≠ mediana.',
    'Comparar dispersión con el rango cuando hay atípicos (usá RI).',
    'Olvidar concluir en el contexto: “el proveedor A tarda más y es más variable”.',
  ],
  quiz: [
    { q: '¿Cuál de estas medidas NO es robusta a valores atípicos?', op: ['Mediana', 'Rango intercuartílico', 'Desvío estándar', 'MAD'], ok: 2, exp: 'El desvío usa todos los datos en una suma de cuadrados: un atípico lo infla mucho.' },
    { q: 'Si la media es 52 y la mediana 47, la distribución es…', op: ['Simétrica', 'Asimétrica a derecha', 'Asimétrica a izquierda', 'No se puede saber'], ok: 1, exp: 'Media > mediana: la cola larga tira la media hacia los valores grandes.' },
    { q: 'Q1 = 20, Q3 = 30. ¿A partir de qué valor un dato grande es atípico?', op: ['30', '40', '45', '50'], ok: 2, exp: 'RI = 10; L_S = 30 + 1,5·10 = 45.' },
  ],
},

/* ---------------------------------------------------------------- U03 */
{
  id: 'u03', parcial: 1, n: '03',
  titulo: 'Distribuciones conjuntas',
  bajada: 'Densidad conjunta, marginales, condicionales e independencia. La base matemática de la estimación bayesiana.',
  tiempo: '50 min',
  temas: [
    'Verifico que una conjunta integre 1 (y hallo la constante k)',
    'Dibujo el recinto y saco los límites de integración',
    'Calculo marginales integrando la otra variable',
    'Calculo condicionales (conjunta / marginal)',
    'Calculo probabilidades condicionales',
    'Decido si X e Y son independientes',
  ],
  idea: R`
    <p>Una densidad conjunta \(f(x,y)\) describe cómo se reparten <strong>dos variables a la vez</strong>. De ella salen dos cosas: la <strong>marginal</strong> (qué pasa con una sola variable, “olvidando” la otra) y la <strong>condicional</strong> (qué pasa con una variable cuando ya sabés cuánto vale la otra).</p>
    <p>¿Por qué está en la materia? Porque la <strong>a posteriori bayesiana es una condicional</strong>: es la conjunta (datos y parámetro) dividida la marginal de los datos. Si entendés esto, la Unidad 04 es mecánica.</p>`,
  teoria: R`
    <h4>Las tres operaciones</h4>
    <ul>
      <li><strong>Marginal de X:</strong> integro la conjunta <em>respecto de y</em>. El resultado depende solo de x.</li>
      <li><strong>Condicional de Y dado x:</strong> conjunta dividida la marginal de X. La variable es la de la izquierda de la barra; x queda fija como parámetro.</li>
      <li><strong>Independencia:</strong> X e Y son independientes si y solo si \(f(x,y) = f(x)\,f(y)\) en todo el recinto.</li>
    </ul>
    <h4>La parte difícil: los límites</h4>
    <p>Siempre <strong>dibujá el recinto</strong> donde \(f(x,y) &gt; 0\). Para integrar respecto de y, fijá un x y mirá entre qué valores se mueve y. En el triángulo \(x \ge 0,\ y \ge 0,\ x + y \le 1\): para x fijo, y va de 0 a 1 − x.</p>
    <div class="callout"><span class="meta">Atajo para independencia</span><p>Si los límites de una variable dependen de la otra (recinto no rectangular, como un triángulo), <strong>no son independientes</strong>. Si el recinto es un rectángulo, todavía tenés que chequear que la conjunta se factorice.</p></div>
    <h4>Hallar la constante k</h4>
    <p>Si te dan \(f(x,y) = k\cdot g(x,y)\), usá que el volumen total es 1: \(\iint k\,g(x,y)\,dx\,dy = 1\) y despejá k.</p>`,
  formulas: [
    { nombre: 'Condición de densidad', tex: R`f(x,y) \ge 0 \qquad \iint_{\mathbb{R}^2} f(x,y)\,dx\,dy = 1`, simbolos: [['f(x,y)', 'Densidad conjunta.']] },
    { nombre: 'Marginales', tex: R`f(x) = \int f(x,y)\,dy \qquad f(y) = \int f(x,y)\,dx`, simbolos: [['f(x)', 'Marginal de X (integro en y).'], ['f(y)', 'Marginal de Y (integro en x).']] },
    { nombre: 'Condicionales', tex: R`f(y \mid x) = \frac{f(x,y)}{f(x)} \qquad f(x \mid y) = \frac{f(x,y)}{f(y)}`, simbolos: [['f(y | x)', 'Densidad de Y cuando X vale x.']] },
    { nombre: 'Independencia', tex: R`X, Y \text{ independientes} \iff f(x,y) = f(x)\,f(y)`, simbolos: [['⇔', 'Tiene que valer para todo (x, y) del recinto.']] },
  ],
  receta: [
    R`<p><strong>Dibujá el recinto</strong> y escribí los límites de cada variable.</p>`,
    R`<p>Si hay una constante, <strong>integrá todo e igualá a 1</strong>.</p>`,
    R`<p><strong>Marginal:</strong> integrá respecto de la <em>otra</em> variable, con los límites que salen del dibujo. Escribí el dominio del resultado.</p>`,
    R`<p><strong>Condicional:</strong> conjunta / marginal. Escribí su dominio (depende del valor fijo).</p>`,
    R`<p><strong>Probabilidad condicional:</strong> reemplazá el valor fijo e integrá la condicional en el intervalo pedido.</p>`,
    R`<p><strong>Independencia:</strong> multiplicá las marginales y compará con la conjunta.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Conjunta en un triángulo', fuente: 'Repaso 1er parcial · verificado',
      enunciado: R`<p>\(f(x,y) = 24xy\) para \(x \ge 0,\ y \ge 0,\ x + y \le 1\). a) Marginal de X. b) Condicional de Y dado x. c) \(P(Y &lt; 0{,}25 \mid X = 0{,}5)\). d) ¿Independientes?</p>`,
      pasos: [
        R`<p>Recinto: triángulo (0,0), (1,0), (0,1). Para x fijo, y ∈ [0, 1 − x].</p>`,
        R`<p>\[ f(x) = \int_0^{1-x} 24xy\,dy = 12x(1-x)^2, \quad 0 \le x \le 1 \]</p>`,
        R`<p>\[ f(y \mid x) = \frac{24xy}{12x(1-x)^2} = \frac{2y}{(1-x)^2}, \quad 0 \le y \le 1-x \]</p>`,
        R`<p>Con x = 0,5: \(f(y \mid 0{,}5) = 8y\) en [0; 0,5]. \(P = \int_0^{0{,}25} 8y\,dy = 4\cdot 0{,}25^2 = \mathbf{0{,}25}\).</p>`,
        R`<p>\(f(y) = 12y(1-y)^2\); el producto de marginales no es 24xy. Además el recinto no es rectangular.</p>`,
      ],
      conclusion: R`X e Y no son independientes. Dado X = 0,5, la probabilidad de que Y sea menor que 0,25 es 0,25.`,
    },
  ],
  errores: [
    'Poner límites numéricos fijos (0 a 1) cuando el recinto es un triángulo.',
    'Olvidar escribir el dominio de la marginal o la condicional.',
    'En la condicional, dividir por la marginal equivocada (dividí por la de la variable que está fija).',
    'Concluir independencia solo porque la conjunta “parece” un producto, sin mirar el recinto.',
  ],
  quiz: [
    { q: 'Para obtener la marginal de Y a partir de f(x,y) hay que…', op: ['Integrar respecto de y', 'Integrar respecto de x', 'Dividir por f(x)', 'Derivar respecto de x'], ok: 1, exp: 'Se “elimina” la otra variable integrándola: para f(y) integrás en dx.' },
    { q: 'f(x,y) = k en el cuadrado [0,2]×[0,2]. ¿Cuánto vale k?', op: ['1/2', '1/4', '1', '4'], ok: 1, exp: 'El área es 4, así que k·4 = 1 → k = 1/4.' },
    { q: 'Si el recinto es x + y ≤ 1 (triángulo), X e Y…', op: ['Son independientes siempre', 'No pueden ser independientes', 'Son independientes si k = 1', 'Depende de la marginal'], ok: 1, exp: 'Los límites de y dependen de x; la conjunta no puede factorizarse en todo el plano.' },
  ],
},

/* ---------------------------------------------------------------- U04 */
{
  id: 'u04', parcial: 1, n: '04',
  titulo: 'Estimación bayesiana',
  bajada: 'A priori, verosimilitud y a posteriori. Reconocer Beta y Gamma, estimar el parámetro y dar un intervalo de credibilidad.',
  tiempo: '70 min',
  temas: [
    'Diferencio enfoque clásico y bayesiano',
    'Defino la variable aleatoria y su modelo (Binomial / Exponencial / Poisson)',
    'Planteo a priori Uniforme y verosimilitud',
    'Armo la a posteriori con Bayes y reconozco Beta o Gamma',
    'Calculo la constante C sin integrar',
    'Doy media, moda y varianza de la a posteriori',
    'Calculo probabilidades e intervalos de credibilidad',
  ],
  idea: R`
    <p>En el enfoque <strong>clásico</strong>, el parámetro (por ejemplo la proporción p de piezas defectuosas) es un número fijo y desconocido; lo estimás con \(\hat p = r/n\). En el enfoque <strong>bayesiano</strong>, el parámetro es una <strong>variable aleatoria</strong>: tiene una distribución que expresa lo que sabés sobre él.</p>
    <p>El proceso es siempre el mismo: arrancás con una <strong>a priori</strong> (si no sabés nada, Uniforme), mirás los datos y con el teorema de Bayes obtenés la <strong>a posteriori</strong>. Es el <em>ejercicio 2 típico del 1er parcial</em>.</p>
    <p>El truco de la cátedra: <strong>no integres</strong>. Cuando la a posteriori queda como \(C\,p^a(1-p)^b\), es una <strong>Beta</strong>; cuando queda \(C\,\lambda^a e^{-b\lambda}\), es una <strong>Gamma</strong>. La constante y los momentos salen de fórmula.</p>`,
  teoria: R`
    <h4>Las piezas de Bayes</h4>
    <ul>
      <li><strong>A priori \(f(\theta)\):</strong> lo que sabés antes de los datos. Sin información: \(p \sim U(0,1)\), o sea \(f(p) = 1\).</li>
      <li><strong>Verosimilitud \(L(\text{datos}\mid\theta)\):</strong> la probabilidad de lo observado si el parámetro valiera θ. Sale del modelo: Binomial para “r éxitos en n”, Exponencial para tiempos, Poisson para conteos.</li>
      <li><strong>A posteriori \(f(\theta\mid\text{datos})\):</strong> verosimilitud × a priori, normalizada. Es una <em>condicional</em> (Unidad 03).</li>
    </ul>
    <h4>Caso Binomial (proporción p)</h4>
    <p>Con r éxitos en n ensayos y a priori Uniforme, el combinatorio se cancela y queda \(C\,p^r(1-p)^{n-r}\): una <strong>Beta(α = r + 1, β = n − r + 1)</strong>.</p>
    <h4>Caso Exponencial (tasa λ)</h4>
    <p>Con n tiempos observados \(x_i\) y a priori Uniforme en (0, ∞): \(C\,\lambda^n e^{-\lambda\sum x_i}\), una <strong>Gamma(n + 1, Σxᵢ)</strong>.</p>
    <h4>Qué se reporta</h4>
    <ul>
      <li><strong>Estimación puntual:</strong> la media de la a posteriori (o la moda, si la piden; con a priori Uniforme la moda coincide con la estimación clásica r/n).</li>
      <li><strong>Probabilidad:</strong> \(P(p \le a) = \int_0^a f(p\mid\text{datos})\,dp\). Con exponentes chicos se integra a mano desarrollando el binomio.</li>
      <li><strong>Intervalo de credibilidad (1 − α):</strong> los percentiles α/2 y 1 − α/2 de la a posteriori. A diferencia del intervalo de confianza, acá sí se puede decir “p está en el intervalo con probabilidad 0,95”.</li>
      <li><strong>Predictiva:</strong> probabilidad de un dato futuro, integrando sobre el parámetro.</li>
    </ul>`,
  formulas: [
    { nombre: 'Teorema de Bayes (densidades)', tex: R`f(\theta \mid \text{datos}) = \frac{L(\text{datos} \mid \theta)\, f(\theta)}{\int L(\text{datos} \mid \theta)\, f(\theta)\, d\theta}`,
      simbolos: [['θ', 'Parámetro desconocido (p, λ, μ).'], ['f(θ)', 'A priori.'], ['L', 'Verosimilitud.'], ['f(θ | datos)', 'A posteriori.']] },
    { nombre: 'Binomial + Uniforme → Beta', tex: R`f(p \mid \text{datos}) = C\, p^{r}(1-p)^{n-r} \sim \text{Beta}(r+1,\; n-r+1) \qquad C = \frac{(n+1)!}{r!\,(n-r)!}`,
      simbolos: [['r, n', 'Éxitos observados y ensayos.'], ['C', 'Constante que hace que el área sea 1.']] },
    { nombre: 'Momentos de la Beta(α, β)', tex: R`E(p) = \frac{\alpha}{\alpha+\beta} \qquad Mo(p) = \frac{\alpha-1}{\alpha+\beta-2} \qquad V(p) = \frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}`,
      simbolos: [['E(p)', 'Estimación puntual habitual.'], ['Mo(p)', 'Pico de la curva (= r/n con a priori uniforme).']] },
    { nombre: 'Exponencial + Uniforme → Gamma', tex: R`f(\lambda \mid \text{datos}) = C\,\lambda^{n} e^{-\lambda \sum x_i} \sim \text{Gamma}\left(n+1,\; \textstyle\sum x_i\right) \qquad E(\lambda) = \frac{n+1}{\sum x_i} \qquad Mo(\lambda) = \frac{n}{\sum x_i}`,
      simbolos: [['λ', 'Tasa (eventos por unidad de tiempo).'], ['Σxᵢ', 'Suma de los tiempos observados.']] },
    { nombre: 'Predictiva', tex: R`P(R = r \mid \text{datos}) = \int P(R = r \mid p)\, f(p \mid \text{datos})\, dp`, simbolos: [['R', 'Resultado futuro.']] },
  ],
  receta: [
    R`<p><strong>Definí la variable aleatoria</strong> (lo exige la cátedra): “R = cantidad de piezas defectuosas en 20; R ~ Bin(20, p)”.</p>`,
    R`<p><strong>A priori:</strong> sin información, \(p \sim U(0,1)\), \(f(p) = 1\) en (0,1).</p>`,
    R`<p><strong>Bayes:</strong> escribí verosimilitud × a priori sobre la integral. Tachá el combinatorio (constante).</p>`,
    R`<p><strong>Reconocé la familia</strong> y sus parámetros. Calculá C con la fórmula.</p>`,
    R`<p><strong>Estimá:</strong> media (y moda si la piden). Compará con la clásica r/n.</p>`,
    R`<p><strong>Probabilidad / intervalo:</strong> integrá la a posteriori o usá percentiles. Concluí en palabras.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Builds que fallan', fuente: 'Repaso 1er parcial · verificado',
      enunciado: R`<p>Sin información previa se revisan 10 builds y 3 fallan. a) A posteriori de p. b) Media y moda. c) \(P(p \le 0{,}2)\). d) Intervalo de credibilidad 95 %.</p>`,
      pasos: [
        R`<p>R = builds que fallan en 10; R ~ Bin(10, p); r = 3. A priori p ~ U(0,1).</p>`,
        R`<p>\[ f(p \mid \text{datos}) = \frac{p^3(1-p)^7}{\int_0^1 p^3(1-p)^7\,dp} = C\,p^3(1-p)^7 \]</p>`,
        R`<p>Es una <strong>Beta(4, 8)</strong>. C = 11!/(3!·7!) = <strong>1320</strong>.</p>`,
        R`<p>E(p) = 4/12 = <strong>0,333</strong>; Mo = 3/10 = <strong>0,30</strong>.</p>`,
        R`<p>\(P(p \le 0{,}2) = \int_0^{0{,}2} 1320\,p^3(1-p)^7\,dp = \mathbf{0{,}161}\).</p>`,
        R`<p>Percentiles 2,5 % y 97,5 % de la Beta(4, 8): <strong>[0,109 ; 0,610]</strong>.</p>`,
      ],
      conclusion: R`Se estima que falla el 33 % de los builds. Con 95 % de credibilidad, la proporción está entre 11 % y 61 %. La probabilidad de que sea a lo sumo 20 % es 0,161.`,
    },
  ],
  errores: [
    'No definir la variable aleatoria ni su distribución.',
    'Confundir los parámetros: Beta(r + 1, n − r + 1), no Beta(r, n − r).',
    'Integrar a mano para hallar C cuando sale de fórmula.',
    'Interpretar el intervalo de credibilidad como uno de confianza (o al revés).',
  ],
  quiz: [
    { q: 'Con a priori Uniforme, 2 defectuosas en 15 piezas. La a posteriori es…', op: ['Beta(2, 13)', 'Beta(3, 14)', 'Beta(3, 13)', 'Gamma(3, 15)'], ok: 1, exp: 'α = r + 1 = 3 y β = n − r + 1 = 14.' },
    { q: 'La moda de la a posteriori con a priori Uniforme coincide con…', op: ['La media de la Beta', 'r / n', '(r + 1) / (n + 2)', '0,5'], ok: 1, exp: 'Mo = (α − 1)/(α + β − 2) = r/n: la estimación clásica.' },
    { q: 'En el enfoque bayesiano el parámetro es…', op: ['Una constante conocida', 'Una constante desconocida', 'Una variable aleatoria', 'Un estadístico'], ok: 2, exp: 'Esa es la diferencia central con el enfoque clásico.' },
  ],
},

/* ---------------------------------------------------------------- U05 */
{
  id: 'u05', parcial: 1, n: '05',
  titulo: 'Ensayo de hipótesis: la receta',
  bajada: 'H0 y H1, tipo de prueba, errores tipo I y II, zona de rechazo, p-valor y conclusión. Los 6 pasos que se repiten en todo el resto de la materia.',
  tiempo: '50 min',
  temas: [
    'Planteo H0 (con el igual) y H1 (lo que se quiere probar)',
    'Elijo bilateral, unilateral izquierda o derecha según H1',
    'Explico error tipo I (α) y tipo II (β)',
    'Dibujo la curva y sombreo la zona de rechazo',
    'Calculo el p-valor según la cola',
    'Concluyo con la frase correcta y en contexto',
  ],
  idea: R`
    <p>Un ensayo de hipótesis es un <strong>juicio</strong>: H0 es “inocente” (el status quo) y sólo se rechaza si los datos la hacen muy poco creíble. El p-valor responde: <em>si H0 fuera cierta, ¿qué tan raro sería ver algo así o más extremo?</em> Si es más raro que α, rechazás.</p>
    <p>Por eso nunca se “acepta” H0: a lo sumo <strong>no hay evidencia suficiente para rechazarla</strong>. Todas las pruebas de la materia (medias, proporciones, varianzas, χ², ANOVA, regresión) siguen esta misma receta; lo único que cambia es el estadístico.</p>`,
  teoria: R`
    <h4>Hipótesis</h4>
    <ul>
      <li><strong>H0:</strong> siempre lleva el igual (=, ≥, ≤). Es lo que se supone cierto.</li>
      <li><strong>H1:</strong> lo que el enunciado quiere probar. Lleva ≠, &lt; o &gt;.</li>
      <li>El signo de H1 decide la cola: <strong>≠ bilateral</strong> (α/2 en cada cola), <strong>&lt; izquierda</strong>, <strong>&gt; derecha</strong>.</li>
      <li>Si el enunciado no da nivel de significación, se asume <strong>α = 5 %</strong>.</li>
    </ul>
    <h4>Errores</h4>
    <div class="tbl-wrap"><table class="data lite">
      <tr><th></th><th>H0 verdadera</th><th>H0 falsa</th></tr>
      <tr><td>Rechazo H0</td><td>Error tipo I (α)</td><td>Correcto (potencia 1 − β)</td></tr>
      <tr><td>No rechazo H0</td><td>Correcto</td><td>Error tipo II (β)</td></tr>
    </table></div>
    <h4>Dos formas equivalentes de decidir</h4>
    <ul>
      <li><strong>Con la zona de rechazo:</strong> si el estadístico observado cae más allá del valor crítico, rechazo.</li>
      <li><strong>Con el p-valor:</strong> si p &lt; α, rechazo. En bilateral, el p-valor es el doble de la cola.</li>
    </ul>
    <div class="callout"><span class="meta">La frase de conclusión</span><p>“Con un NS del 5 %, <strong>hay evidencia suficiente para rechazar H0</strong>; por lo tanto [conclusión en palabras del problema].” o “<strong>No hay evidencia suficiente para rechazar H0</strong>; no se puede afirmar que…”. Nunca “se acepta H0”.</p></div>
    <h4>Valores críticos de Z que conviene saber</h4>
    <p>z(0,95) = 1,645 · z(0,975) = 1,96 · z(0,99) = 2,326 · z(0,995) = 2,576. Para el resto, usá la <a href="#/herramientas">calculadora de la web</a> o las tablas.</p>`,
  formulas: [
    { nombre: 'Errores', tex: R`\alpha = P(\text{rechazar } H_0 \mid H_0 \text{ V}) \qquad \beta = P(\text{no rechazar } H_0 \mid H_0 \text{ F})`, simbolos: [['α', 'Nivel de significación (error tipo I).'], ['β', 'Error tipo II.']] },
    { nombre: 'p-valor según la cola', tex: R`\text{Bilateral: } 2\,P(Z \ge |z_{obs}|) \qquad \text{Izq.: } P(Z \le z_{obs}) \qquad \text{Der.: } P(Z \ge z_{obs})`, simbolos: [['z_obs', 'Estadístico calculado con los datos.']] },
    { nombre: 'Una media con σ conocido', tex: R`Z = \frac{\bar X - \mu_0}{\sigma/\sqrt{n}} \sim N(0,1)`, simbolos: [['μ₀', 'Valor de la media que plantea H0.'], ['σ/√n', 'Error estándar de la media.']] },
  ],
  receta: [
    R`<p><strong>Definí variables, datos y supuestos</strong> (normalidad, independencia, varianzas conocidas o no).</p>`,
    R`<p><strong>Plantéa H0 y H1</strong> en palabras y en símbolos.</p>`,
    R`<p><strong>Elegí el estadístico</strong> y su distribución bajo H0.</p>`,
    R`<p><strong>Graficá</strong> la curva, sombreá α y marcá los críticos (zona de rechazo y de no rechazo).</p>`,
    R`<p><strong>Calculá el estadístico observado</strong> con los datos.</p>`,
    R`<p><strong>p-valor y conclusión</strong> en el contexto del problema.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Máquina empaquetadora', fuente: 'Repaso 1er parcial · verificado',
      enunciado: R`<p>Debe empaquetar en media 350 g. Peso normal con σ = 6 g. Una muestra de 36 paquetes dio x̄ = 348 g. Con NS 5 %, ¿hay que ajustarla?</p>`,
      pasos: [
        R`<p>X = peso de un paquete, X ~ N(μ, 6). n = 36, x̄ = 348.</p>`,
        R`<p>H0: μ = 350 · H1: μ ≠ 350 → <strong>bilateral</strong>.</p>`,
        R`<p>Z = (X̄ − 350)/(6/√36) ~ N(0,1). Críticos ±1,96.</p>`,
        R`<p>z = (348 − 350)/1 = <strong>−2,00</strong>.</p>`,
        R`<p>p = 2·P(Z ≤ −2) = 2·0,0228 = <strong>0,0455 &lt; 0,05</strong>.</p>`,
      ],
      grafico: { dist: 'z', tail: 'two', alpha: 0.05, obs: -2.0, label: 'z obs = −2,00 cae en la zona de rechazo izquierda.' },
      conclusion: R`Hay evidencia suficiente para rechazar H0: el peso medio no es 350 g, así que la máquina necesita ajuste.`,
    },
  ],
  errores: [
    'Poner el igual en H1 o la desigualdad estricta en H0.',
    'Elegir la cola por el valor de la muestra y no por la pregunta del enunciado.',
    'Olvidar multiplicar por 2 el p-valor en una prueba bilateral.',
    'Escribir “se acepta H0”.',
    'No concluir en palabras del problema.',
  ],
  quiz: [
    { q: '“¿La nueva versión reduce el tiempo medio de carga?” La H1 correcta es…', op: ['μ ≠ μ₀', 'μ < μ₀', 'μ > μ₀', 'μ = μ₀'], ok: 1, exp: 'Reducir = menor: unilateral a izquierda.' },
    { q: 'p-valor = 0,03 con α = 0,01. ¿Qué concluís?', op: ['Se rechaza H0', 'No hay evidencia para rechazar H0', 'Se acepta H1', 'Hay que cambiar α'], ok: 1, exp: '0,03 > 0,01: no se rechaza a ese nivel.' },
    { q: 'El error tipo I es…', op: ['No rechazar H0 siendo falsa', 'Rechazar H0 siendo verdadera', 'Rechazar H1 siendo verdadera', 'Equivocarse en la cuenta'], ok: 1, exp: 'Su probabilidad es α.' },
  ],
},

/* ---------------------------------------------------------------- U06 */
{
  id: 'u06', parcial: 1, n: '06',
  titulo: 'Comparación de medias: casos 1 a 4',
  bajada: 'Cómo elegir el caso según normalidad, independencia y varianzas, y cómo resolver cada uno.',
  tiempo: '90 min',
  temas: [
    'Completo la tabla de supuestos (normal, independiente, σ conocidas)',
    'Reconozco muestras apareadas (caso 3)',
    'Resuelvo caso 1 (Z con varianzas conocidas)',
    'Resuelvo caso 2 (T con varianza amalgamada)',
    'Resuelvo caso 3 (T sobre las diferencias)',
    'Resuelvo caso 4 (Z por TCL, muestras grandes)',
    'Uso la prueba F para decidir entre caso 2 y 4',
  ],
  idea: R`
    <p>Querés saber si dos poblaciones tienen la misma media. La prueba depende de <strong>tres preguntas</strong>, en este orden:</p>
    <ol>
      <li>¿Las muestras son <strong>apareadas</strong> (los mismos individuos medidos dos veces)? → <strong>caso 3</strong>.</li>
      <li>¿Conocés las <strong>varianzas poblacionales</strong>? → <strong>caso 1</strong>.</li>
      <li>¿Son <strong>normales</strong>? Si sí, hacé la prueba F: si las varianzas son iguales → <strong>caso 2</strong>; si no (y las muestras son grandes) → <strong>caso 4</strong>. Si no son normales y las muestras son grandes → <strong>caso 4</strong> por TCL.</li>
    </ol>
    <p>En el parcial esto es el <em>inciso c</em>: viene después de la prueba F del inciso b, así que el resultado de la F decide el caso.</p>`,
  teoria: R`
    <div class="tbl-wrap"><table class="data">
      <tr><th>Caso</th><th>¿Normales?</th><th>¿Independientes?</th><th>¿σ² conocidas?</th><th>Estadístico</th></tr>
      <tr><td>1</td><td>Sí</td><td>Sí</td><td>Sí</td><td>Z ~ N(0,1)</td></tr>
      <tr><td>2</td><td>Sí</td><td>Sí</td><td>No, iguales</td><td>T con n + m − 2 gl</td></tr>
      <tr><td>3</td><td>Sí</td><td>No (apareadas)</td><td>No</td><td>T con n − 1 gl sobre D</td></tr>
      <tr><td>4</td><td>No / no se sabe</td><td>Sí</td><td>No</td><td>Z por TCL (n, m ≥ 30)</td></tr>
    </table></div>
    <h4>Hipótesis</h4>
    <p>Siempre sobre la diferencia: \(H_0: \mu_x - \mu_y = \delta_0\) (o ≥, ≤), casi siempre con \(\delta_0 = 0\). “¿A es más lento que B?” → \(H_1: \mu_x &gt; \mu_y\).</p>
    <h4>Apareadas</h4>
    <p>Si son <strong>las mismas unidades</strong> (antes/después, mismo servidor con dos configuraciones), calculás \(D_i = X_i - Y_i\) y hacés una prueba de <strong>una sola media</strong> sobre D. El signo de H1 tiene que ser coherente con cómo definiste D.</p>
    <h4>Caso 2: la varianza amalgamada</h4>
    <p>Si las varianzas son iguales, se combinan en un único desvío \(\tilde S\) ponderando por los grados de libertad de cada muestra.</p>
    <div class="callout"><span class="meta">Si el enunciado no dice “normal”</span><p>El parcial resuelto escribe “se asume normalidad”. Con muestras grandes (≥ 30) también podés justificar con el caso 4 por TCL. Escribí siempre el supuesto que usás.</p></div>`,
  formulas: [
    { nombre: 'Caso 1 · varianzas conocidas', tex: R`Z = \frac{\bar{X} - \bar{Y} - \delta_0}{\sqrt{\dfrac{\sigma_x^2}{n} + \dfrac{\sigma_y^2}{m}}} \sim N(0,1)`, simbolos: [['n, m', 'Tamaños de cada muestra.'], ['σ²', 'Varianzas poblacionales (dato).']] },
    { nombre: 'Caso 2 · varianzas iguales desconocidas', tex: R`T = \frac{\bar{X} - \bar{Y} - \delta_0}{\tilde{S}\sqrt{\dfrac{1}{n} + \dfrac{1}{m}}} \sim t_{n+m-2} \qquad \tilde{S}^2 = \frac{(n-1)S_x^2 + (m-1)S_y^2}{n+m-2}`, simbolos: [['S̃', 'Desvío amalgamado (pooleado).']] },
    { nombre: 'Caso 3 · apareadas', tex: R`T = \frac{\bar{D} - \delta_0}{S_D / \sqrt{n}} \sim t_{n-1} \qquad D_i = X_i - Y_i`, simbolos: [['D̄, S_D', 'Media y desvío de las diferencias.'], ['n', 'Cantidad de pares.']] },
    { nombre: 'Caso 4 · muestras grandes', tex: R`Z = \frac{\bar{X} - \bar{Y} - \delta_0}{\sqrt{\dfrac{S_x^2}{n} + \dfrac{S_y^2}{m}}} \approx N(0,1)`, simbolos: [['≈', 'Aproximación por Teorema Central del Límite.']] },
  ],
  receta: [
    R`<p><strong>Completá la tabla de supuestos</strong> con lo que dice el enunciado (normal, independiente, σ conocidas, n).</p>`,
    R`<p><strong>Elegí el caso.</strong> Si hace falta, hacé antes la prueba F (Unidad 07).</p>`,
    R`<p><strong>Hipótesis</strong> sobre la diferencia, con la cola que pide la pregunta.</p>`,
    R`<p><strong>Críticos:</strong> Z de tabla (casos 1 y 4) o t con los gl del caso (2 y 3).</p>`,
    R`<p><strong>Estadístico observado</strong> y <strong>p-valor</strong>.</p>`,
    R`<p><strong>Concluí</strong> en contexto, mirando el NS que pide el enunciado.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Caso 2 · dos líneas de producción', fuente: 'Repaso 1er parcial · verificado',
      enunciado: R`<p>Tiempos de armado normales. X: n = 12, x̄ = 24,6, Sx² = 9,2. Y: m = 10, ȳ = 22,1, Sy² = 7,8. NS 5 %. ¿Difieren las medias?</p>`,
      pasos: [
        R`<p>Prueba F previa: F = 9,2/7,8 = 1,18 entre 0,279 y 3,91 → no se rechaza igualdad de varianzas → <strong>caso 2</strong>.</p>`,
        R`<p>H0: μx = μy · H1: μx ≠ μy (bilateral).</p>`,
        R`<p>S̃² = (11·9,2 + 9·7,8)/20 = 8,57 → S̃ = 2,927.</p>`,
        R`<p>t = 2,5 / (2,927·√(1/12 + 1/10)) = 2,5/1,253 = <strong>1,99</strong>. Crítico t(20; 0,975) = 2,086.</p>`,
        R`<p>p = 2·P(T₂₀ ≥ 1,99) = <strong>0,060 &gt; 0,05</strong>.</p>`,
      ],
      grafico: { dist: 't', df1: 20, tail: 'two', alpha: 0.05, obs: 1.99, label: 't obs = 1,99 queda justo antes de 2,086.' },
      conclusion: R`No hay evidencia suficiente para rechazar H0: no se puede afirmar que los tiempos medios difieran (aunque está cerca del límite).`,
    },
    {
      titulo: 'Caso 3 · capacitación (apareadas)', fuente: 'Repaso 1er parcial · verificado',
      enunciado: R`<p>8 empleados, tiempo antes: 32, 28, 35, 30, 33, 29, 31, 34; después: 29, 27, 31, 30, 30, 26, 30, 31. Normalidad, NS 5 %. ¿Redujo el tiempo medio?</p>`,
      pasos: [
        R`<p>Mismos empleados → <strong>apareadas</strong>. D = antes − después: 3, 1, 4, 0, 3, 3, 1, 3.</p>`,
        R`<p>D̄ = 2,25 · S_D = 1,389.</p>`,
        R`<p>H0: μ_D ≤ 0 · H1: μ_D &gt; 0 (derecha). Crítico t(7; 0,95) = 1,895.</p>`,
        R`<p>t = 2,25/(1,389/√8) = <strong>4,58</strong>; p = <strong>0,0013</strong>.</p>`,
      ],
      grafico: { dist: 't', df1: 7, tail: 'right', alpha: 0.05, obs: 4.58 },
      conclusion: R`Hay evidencia suficiente para rechazar H0: la capacitación redujo el tiempo medio de la tarea.`,
    },
    {
      titulo: 'Caso 4 · baterías de notebook', fuente: 'Repaso 1er parcial · verificado',
      enunciado: R`<p>Sin saber si es normal. X: n = 50, x̄ = 7,8, Sx² = 2,25. Y: m = 60, ȳ = 7,1, Sy² = 3,24. NS 1 %. ¿X dura más?</p>`,
      pasos: [
        R`<p>No normal, independientes, muestras grandes → <strong>caso 4</strong>.</p>`,
        R`<p>H0: μx ≤ μy · H1: μx &gt; μy. Crítico z(0,99) = 2,326.</p>`,
        R`<p>z = 0,7/√(2,25/50 + 3,24/60) = 0,7/0,315 = <strong>2,22</strong>; p = 0,013.</p>`,
      ],
      grafico: { dist: 'z', tail: 'right', alpha: 0.01, obs: 2.22 },
      conclusion: R`Al 1 % no hay evidencia suficiente para afirmar que X dure más (al 5 % sí se rechazaría: siempre mirá el NS pedido).`,
    },
  ],
  errores: [
    'No reconocer muestras apareadas y tratarlas como independientes.',
    'Usar caso 2 sin justificar igualdad de varianzas con la prueba F.',
    'Usar los gl equivocados: n + m − 2 en caso 2, n − 1 en caso 3.',
    'Definir D = después − antes y dejar H1 con el signo de antes − después.',
  ],
  quiz: [
    { q: 'Se mide el tiempo de 15 consultas en el mismo servidor con dos índices distintos. ¿Qué caso es?', op: ['Caso 1', 'Caso 2', 'Caso 3', 'Caso 4'], ok: 2, exp: 'Las mismas consultas medidas dos veces: muestras apareadas.' },
    { q: 'Normales, varianzas desconocidas y la prueba F no rechaza H0. n = 10, m = 14. ¿Gl del estadístico?', op: ['9', '13', '22', '24'], ok: 2, exp: 'Caso 2: n + m − 2 = 22.' },
    { q: '¿Cuándo se usa el caso 4?', op: ['Con varianzas conocidas', 'Con muestras apareadas', 'Sin normalidad y con muestras grandes', 'Siempre que n < 30'], ok: 2, exp: 'Se apoya en el TCL, que necesita muestras grandes.' },
  ],
},

/* ---------------------------------------------------------------- U07 */
{
  id: 'u07', parcial: 1, n: '07',
  titulo: 'Proporciones y varianzas (F)',
  bajada: 'Comparar porcentajes de éxito con Z asintótica y comparar variabilidades con la F de Fisher.',
  tiempo: '60 min',
  temas: [
    'Defino X ~ Bin(px, n) e Y ~ Bin(py, m)',
    'Calculo p̂ y el estadístico Z de proporciones',
    'Planteo la prueba F de varianzas (bilateral)',
    'Busco Li y Ls de la F (no es simétrica)',
    'Uso 1/F con los gl invertidos para la cola izquierda',
    'Uso el resultado de la F para elegir el caso de medias',
  ],
  idea: R`
    <p><strong>Proporciones:</strong> cuando la variable es éxito/fracaso (compra o no, falla o no), comparás el porcentaje de éxito de dos poblaciones. Con muestras grandes, la diferencia de proporciones es aproximadamente normal: el estadístico es Z.</p>
    <p><strong>Varianzas:</strong> la prueba F compara la <em>variabilidad</em>. Si las varianzas fueran iguales, el cociente \(S_x^2/S_y^2\) debería dar cerca de 1. Es el <em>inciso b del 1er parcial</em> y decide el caso del inciso c.</p>`,
  teoria: R`
    <h4>Comparación de proporciones</h4>
    <ul>
      <li>X = cantidad de éxitos en n, X ~ Bin(px, n). Y ~ Bin(py, m).</li>
      <li>\(\hat p_x = x/n\), \(\hat p_y = y/m\).</li>
      <li>Prueba asintótica (muestras grandes) → Z. Hipótesis y pasos iguales que en medias.</li>
    </ul>
    <h4>Prueba F de varianzas</h4>
    <ul>
      <li>Requiere poblaciones <strong>normales e independientes</strong>.</li>
      <li>H0: σx² = σy² · H1: σx² ≠ σy² (casi siempre bilateral).</li>
      <li>F = Sx²/Sy² ~ F con (n − 1, m − 1) gl.</li>
      <li>La F <strong>no es simétrica</strong>: Li y Ls se buscan por separado. Si la tabla sólo trae la cola derecha: \(L_i = 1/F_{m-1,\,n-1;\,1-\alpha/2}\).</li>
      <li>Si no se rechaza → varianzas iguales → caso 2. Si se rechaza → distintas → caso 4 (muestras grandes).</li>
    </ul>`,
  formulas: [
    { nombre: 'Diferencia de proporciones', tex: R`Z = \frac{\hat{p}_x - \hat{p}_y - \delta_0}{\sqrt{\dfrac{\hat{p}_x(1-\hat{p}_x)}{n} + \dfrac{\hat{p}_y(1-\hat{p}_y)}{m}}} \approx N(0,1)`, simbolos: [['p̂', 'Proporción muestral de éxitos.'], ['δ₀', 'Diferencia que plantea H0 (casi siempre 0).']] },
    { nombre: 'Prueba F de varianzas', tex: R`F = \frac{S_x^2}{S_y^2} \sim F_{n-1,\,m-1} \qquad P(F &lt; L_i) = P(F &gt; L_s) = \frac{\alpha}{2}`, simbolos: [['Li, Ls', 'Críticos inferior y superior.']] },
    { nombre: 'Crítico izquierdo con tabla de cola derecha', tex: R`L_i = F_{n-1,\,m-1;\;\alpha/2} = \frac{1}{F_{m-1,\,n-1;\;1-\alpha/2}}`, simbolos: [['1/F', 'Se invierten los gl.']] },
  ],
  receta: [
    R`<p><strong>Proporciones:</strong> definí X e Y binomiales, calculá p̂x y p̂y, hipótesis según la pregunta, Z, p-valor, conclusión.</p>`,
    R`<p><strong>Varianzas:</strong> supuestos (normal, independientes) → H0: σx² = σy² vs ≠.</p>`,
    R`<p>F obs = Sx²/Sy² con gl (n − 1, m − 1). Buscá Li y Ls.</p>`,
    R`<p>Si F obs ∉ [Li, Ls] → rechazo. p-valor = 2·min(cola izq, cola der).</p>`,
    R`<p>Decidí el caso de medias: iguales → caso 2; distintas y grandes → caso 4.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Proporciones · dos diseños de pago', fuente: 'Repaso 1er parcial · verificado',
      enunciado: R`<p>Diseño A: 34 compras en 200 usuarios. Diseño B: 30 en 250. NS 5 %. ¿A tiene mayor tasa?</p>`,
      pasos: [
        R`<p>p̂x = 0,17 · p̂y = 0,12. H0: px ≤ py · H1: px &gt; py (derecha).</p>`,
        R`<p>Denominador √(0,17·0,83/200 + 0,12·0,88/250) = 0,0336.</p>`,
        R`<p>z = 0,05/0,0336 = <strong>1,49</strong> &lt; 1,645; p = 0,068.</p>`,
      ],
      grafico: { dist: 'z', tail: 'right', alpha: 0.05, obs: 1.49 },
      conclusion: R`No hay evidencia suficiente para afirmar que A tenga mayor tasa de compra, aunque la muestra muestre 17 % contra 12 %.`,
    },
    {
      titulo: 'Varianzas · dos proveedores', fuente: 'Repaso 1er parcial · verificado',
      enunciado: R`<p>Normales. X: n = 40, Sx² = 6,3, x̄ = 8,4. Y: m = 45, Sy² = 2,1, ȳ = 7,6. a) ¿Difieren las varianzas? b) ¿Y las medias? NS 5 %.</p>`,
      pasos: [
        R`<p>F = 6,3/2,1 = <strong>3,00</strong> ~ F(39, 44). Li = 0,536 · Ls = 1,845.</p>`,
        R`<p>3,00 &gt; Ls → <strong>rechazo</strong>; p = 0,0005. Varianzas distintas.</p>`,
        R`<p>b) Muestras grandes con varianzas distintas → caso 4: z = 0,8/√(6,3/40 + 2,1/45) = <strong>1,77</strong> &lt; 1,96; p = 0,077.</p>`,
      ],
      grafico: { dist: 'F', df1: 39, df2: 44, tail: 'two', alpha: 0.05, obs: 3.0, label: 'La F es asimétrica: Li y Ls no están a la misma distancia de 1.' },
      conclusion: R`Los proveedores difieren en variabilidad (X es más variable), pero no hay evidencia de que difieran en media.`,
    },
  ],
  errores: [
    'Usar el mismo crítico a izquierda y derecha en la F (no es simétrica).',
    'Invertir el orden de los gl al pasar a 1/F.',
    'Olvidar que la F exige normalidad.',
    'Usar las proporciones en porcentaje (17) en vez de en tanto por uno (0,17).',
  ],
  quiz: [
    { q: 'Sx² = 12 (n = 16) y Sy² = 4 (m = 21). ¿Qué distribución sigue F bajo H0?', op: ['F(16, 21)', 'F(15, 20)', 'F(20, 15)', 't con 35 gl'], ok: 1, exp: 'Gl = (n − 1, m − 1) = (15, 20).' },
    { q: 'Si la prueba F rechaza igualdad de varianzas y n = m = 50, para comparar medias uso…', op: ['Caso 1', 'Caso 2', 'Caso 3', 'Caso 4'], ok: 3, exp: 'Varianzas distintas y muestras grandes: caso 4.' },
    { q: 'En la comparación de proporciones, el estadístico se aproxima a una…', op: ['t de Student', 'Normal estándar', 'χ²', 'F'], ok: 1, exp: 'Es una prueba asintótica: Z ≈ N(0,1).' },
  ],
}
);
})();
