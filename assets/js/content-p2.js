/* =========================================================================
   CONTENIDO · PARCIAL 2
   ========================================================================= */
(function () {
const R = String.raw;
window.UNITS = window.UNITS || [];
window.UNITS.push(

/* ---------------------------------------------------------------- U08 */
{
  id: 'u08', parcial: 2, n: '08',
  titulo: 'χ² de independencia (tablas de contingencia)',
  bajada: 'Dos variables categóricas cruzadas: ¿una depende de la otra? Esperadas, D², grados de libertad y cómo completar la salida de InfoStat.',
  tiempo: '60 min',
  temas: [
    'Reconozco cuándo es una prueba de independencia',
    'Planteo H0 (independientes) y H1',
    'Calculo esperadas: total fila × total columna / n',
    'Verifico la condición: 80 % de celdas con f esp ≥ 5',
    'Calculo D² y gl = (r − 1)(c − 1)',
    'Completo huecos de una salida de InfoStat por diferencia',
    'Concluyo con el p-valor (cola derecha)',
  ],
  idea: R`
    <p>Tenés una muestra clasificada según <strong>dos variables categóricas</strong> (turno y si la pieza salió defectuosa; medio de transporte y día de la semana). La pregunta es si están <strong>relacionadas</strong>.</p>
    <p>La lógica: si fueran independientes, cada celda debería tener una cantidad <strong>esperada</strong> que sale sólo de los totales. Comparás lo observado con lo esperado; si las diferencias son grandes, D² es grande y se rechaza la independencia.</p>
    <p>El ensayo es <strong>siempre unilateral a derecha</strong>: sólo un D² grande contradice H0.</p>`,
  teoria: R`
    <h4>Hipótesis</h4>
    <p>H0: X e Y son independientes, es decir \(P(X = x_i \cap Y = y_j) = P(X = x_i)\,P(Y = y_j)\) para toda celda. H1: no son independientes.</p>
    <h4>Esperadas</h4>
    <p>\(f_{esp\,ij} = \dfrac{\text{total fila } i \cdot \text{total columna } j}{n}\). Las filas y columnas de “Total” no cuentan como categorías.</p>
    <h4>Condición de validez</h4>
    <p>Al menos el <strong>80 % de las celdas</strong> con \(f_{esp} \ge 5\). Se mira en la tabla de <em>esperadas</em>, no en la de observadas.</p>
    <h4>Completar la salida de InfoStat</h4>
    <ul>
      <li>Observadas faltantes: <strong>por diferencia</strong> con el total de su fila o columna.</li>
      <li>Totales faltantes: sumando.</li>
      <li>Esperadas faltantes: con la fórmula de arriba.</li>
      <li>En la línea “Chi Cuadrado Pearson” están Valor (D²), gl y p.</li>
    </ul>`,
  formulas: [
    { nombre: 'Frecuencia esperada', tex: R`f_{esp\,ij} = \frac{(\text{total fila } i)\cdot(\text{total columna } j)}{n}`, simbolos: [['n', 'Total general de la tabla.']] },
    { nombre: 'Estadístico de prueba', tex: R`D^2 = \sum_{i=1}^{r}\sum_{j=1}^{c}\frac{\left(f_{obs\,ij}-f_{esp\,ij}\right)^2}{f_{esp\,ij}} \;\approx\; \chi^2_{(r-1)(c-1)} \qquad p = P(\chi^2 \ge D^2_{obs})`, simbolos: [['r, c', 'Filas y columnas sin los totales.'], ['D²', 'Distancia entre observado y esperado.']] },
  ],
  receta: [
    R`<p><strong>Variables:</strong> nombrá X e Y y sus categorías. Total n.</p>`,
    R`<p><strong>Hipótesis</strong> en palabras: “el turno y la defectuosidad son independientes”.</p>`,
    R`<p><strong>Tabla de esperadas</strong> y chequeo de la condición del 80 %.</p>`,
    R`<p><strong>D²</strong> sumando el aporte de cada celda. <strong>gl</strong> = (r − 1)(c − 1).</p>`,
    R`<p><strong>Crítico</strong> χ²(gl; 1 − α) y <strong>p-valor</strong> de cola derecha.</p>`,
    R`<p><strong>Concluí</strong> y, si rechazás, señalá qué celda aporta más (dónde está la relación).</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Turno y defectuosos', fuente: 'Guía G7 · ejercicio 2 · verificado',
      enunciado: R`<div class="tbl-wrap"><table class="data"><tr><th></th><th>Defectuoso</th><th>No defectuoso</th></tr><tr><td>Matutino</td><td>45</td><td>905</td></tr><tr><td>Vespertino</td><td>55</td><td>890</td></tr><tr><td>Nocturno</td><td>70</td><td>870</td></tr></table></div><p>¿La defectuosidad depende del turno? NS 5 % y 1 %.</p>`,
      pasos: [
        R`<p>Totales: filas 950, 945, 940; columnas 170 y 2665; n = 2835.</p>`,
        R`<p>Esperadas defectuosos: 56,97 · 56,67 · 56,37. Todas ≥ 5.</p>`,
        R`<p>Aportes: matutino-def 2,514; nocturno-def 3,297; resto chicos. <strong>D² = 6,234</strong>.</p>`,
        R`<p>gl = (3 − 1)(2 − 1) = 2. Crítico 5 % = 5,991; p = <strong>0,044</strong>.</p>`,
        R`<p>Al 1 % el crítico es 9,210 y 0,044 &gt; 0,01: no se rechaza.</p>`,
      ],
      grafico: { dist: 'chi2', df1: 2, tail: 'right', alpha: 0.05, obs: 6.234 },
      conclusion: R`Al 5 % hay evidencia de que la defectuosidad depende del turno (el nocturno produce más defectuosos de lo esperado). Al 1 % no alcanza: el p-valor está entre 0,01 y 0,05.`,
    },
  ],
  errores: [
    'Contar la fila o columna de Total al calcular los gl.',
    'Chequear la condición f ≥ 5 en las observadas.',
    'Hacer el p-valor bilateral: en χ² siempre es cola derecha.',
    'Concluir “X causa Y”: la prueba sólo detecta asociación.',
  ],
  quiz: [
    { q: 'Tabla de 4 filas × 3 columnas (sin totales). ¿Gl?', op: ['12', '7', '6', '5'], ok: 2, exp: '(4 − 1)(3 − 1) = 6.' },
    { q: 'Total fila = 200, total columna = 150, n = 600. ¿f esp?', op: ['50', '75', '100', '30'], ok: 0, exp: '200·150/600 = 50.' },
    { q: 'El p-valor de la prueba χ² se calcula…', op: ['Con dos colas', 'Con la cola izquierda', 'Con la cola derecha', 'Depende de H1'], ok: 2, exp: 'Sólo un D² grande contradice H0.' },
  ],
},

/* ---------------------------------------------------------------- U09 */
{
  id: 'u09', parcial: 2, n: '09',
  titulo: 'χ² de bondad de ajuste',
  bajada: '¿Los datos siguen una Normal, Poisson, Binomial o Uniforme? Probabilidades por clase, colapsar clases y gl = K − 1 − m.',
  tiempo: '70 min',
  temas: [
    'Planteo H0 con la distribución y sus parámetros',
    'Completo límites con −∞ y +∞ (o “≥ k”)',
    'Calculo pᵢ con Z (Normal) o con la fórmula (Poisson, Binomial)',
    'Calculo f esp = n·pᵢ',
    'Colapso clases contiguas hasta f esp ≥ 5 en todas',
    'Calculo gl = K − 1 − m',
    'Concluyo con estadístico y p-valor',
  ],
  idea: R`
    <p>Hay <strong>una sola variable</strong> y querés saber si se ajusta a una distribución teórica. Es la misma idea de observado contra esperado, pero lo esperado sale de la distribución de H0.</p>
    <p>En el parcial 2C-2024 apareció así: te dan una tabla con huecos y piden <strong>“completar y organizar la tabla”</strong>. Eso significa: poner −∞ y +∞ en los extremos, calcular las pᵢ y f esp que faltan y <strong>colapsar</strong> clases hasta que todas tengan f esp ≥ 5.</p>`,
  teoria: R`
    <h4>Diferencia con contingencia</h4>
    <p>En bondad de ajuste <strong>cada clase</strong> debe tener f esp ≥ 5 (no el 80 %). Si una no cumple, se une con la contigua.</p>
    <h4>Grados de libertad</h4>
    <p>gl = K − 1 − m. K = clases <em>después de colapsar</em>. m = parámetros que estimaste con la muestra. Si el enunciado da los parámetros (“media 30 y varianza 9”, “λ = ¾”), m = 0.</p>
    <h4>Cuidados</h4>
    <ul>
      <li>Si te dan la <strong>varianza</strong>, sacá la raíz para usar σ en Z.</li>
      <li>En Poisson la última clase es “≥ k”: la variable puede tomar cualquier entero. Si no, las pᵢ no suman 1.</li>
      <li>Escribí los parámetros en H0: “H0: X ~ Normal(μ = 30; σ = 3)”.</li>
    </ul>`,
  formulas: [
    { nombre: 'Probabilidad de cada clase (Normal)', tex: R`p_i = P\!\left(\frac{L_i-\mu}{\sigma} &lt; Z \le \frac{L_s-\mu}{\sigma}\right) \qquad f_{esp\,i} = n\,p_i`, simbolos: [['Lᵢ, Lₛ', 'Límites de la clase.']] },
    { nombre: 'Poisson y Binomial', tex: R`P(K=k) = \frac{\lambda^k e^{-\lambda}}{k!} \qquad P(R=r) = \binom{n}{r} p^r (1-p)^{n-r}`, simbolos: [['λ', 'Media de la Poisson.']] },
    { nombre: 'Estadístico', tex: R`D^2 = \sum_{i=1}^{K}\frac{\left(f_{obs\,i}-f_{esp\,i}\right)^2}{f_{esp\,i}} \approx \chi^2_{K-1-m}`, simbolos: [['K', 'Clases finales.'], ['m', 'Parámetros estimados con la muestra.']] },
  ],
  receta: [
    R`<p><strong>Datos:</strong> variable, distribución de H0 con parámetros, n = Σ f obs. Si no dan NS, α = 0,05.</p>`,
    R`<p><strong>Organizar la tabla:</strong> −∞ / +∞ (o “≥ k”), pᵢ de cada clase, f esp = n·pᵢ.</p>`,
    R`<p><strong>Colapsar</strong> clases contiguas con f esp &lt; 5 (sumando obs y esp).</p>`,
    R`<p><strong>D²</strong> con las clases finales; gl = K − 1 − m.</p>`,
    R`<p><strong>Crítico, p-valor (cola derecha) y conclusión.</strong></p>`,
  ],
  ejemplos: [
    {
      titulo: 'Duración de reuniones (Normal)', fuente: '2do parcial 2C-2024 · ejercicio 2 · verificado',
      enunciado: R`<p>¿La duración (min) sigue una Normal con media 30 y varianza 9? Clases con cortes 24, 27, 30, 33 y f obs 1, 5, 20, 18, 9.</p>`,
      pasos: [
        R`<p>σ = 3. n = 53. Cortes a −2, −1, 0 y +1 desvíos.</p>`,
        R`<p>pᵢ: 0,0228 · 0,1359 · 0,3413 · 0,3413 · 0,1587 → f esp: 1,206 · 7,203 · 18,091 · 18,091 · 8,409.</p>`,
        R`<p>La primera tiene 1,206 &lt; 5 → se une con (24; 27]: nueva (−∞; 27] con obs 6 y esp 8,409.</p>`,
        R`<p>D² = 0,690 + 0,201 + 0,000 + 0,042 = <strong>0,933</strong>. K = 4, m = 0 → gl = 3.</p>`,
        R`<p>Crítico 7,815. p = <strong>0,82</strong>.</p>`,
      ],
      grafico: { dist: 'chi2', df1: 3, tail: 'right', alpha: 0.05, obs: 0.933 },
      conclusion: R`No hay evidencia para rechazar H0: es razonable que la duración siga una Normal(30; 3).`,
    },
    {
      titulo: 'Accidentes por semana (Poisson)', fuente: 'Guía G6 · ejercicio 3 · verificado',
      enunciado: R`<p>¿Sigue una Poisson con media ¾? En 50 semanas: 0 → 24; 1 → 16; 2 → 7; 3 → 2; 4 → 1.</p>`,
      pasos: [
        R`<p>Última clase “≥ 4”. pᵢ: 0,4724 · 0,3543 · 0,1329 · 0,0332 · 0,0073.</p>`,
        R`<p>f esp: 23,62 · 17,71 · 6,64 · 1,66 · 0,37. Uno “2”, “3” y “≥ 4” en “≥ 2”: obs 10, esp 8,67.</p>`,
        R`<p>D² = 0,006 + 0,166 + 0,205 = <strong>0,377</strong>; gl = 3 − 1 − 0 = 2; p = 0,83.</p>`,
      ],
      conclusion: R`No se rechaza H0: la cantidad semanal de accidentes es compatible con una Poisson de media ¾.`,
    },
  ],
  errores: [
    'Usar la varianza como si fuera σ al estandarizar.',
    'Dejar la última clase de una Poisson como “4” en vez de “≥ 4”.',
    'Calcular los gl con las clases de antes de colapsar.',
    'Restar m cuando los parámetros los da el enunciado.',
  ],
  quiz: [
    { q: 'Después de colapsar quedan 5 clases y estimaste μ y σ con la muestra. ¿Gl?', op: ['4', '3', '2', '5'], ok: 2, exp: 'K − 1 − m = 5 − 1 − 2 = 2.' },
    { q: 'Una clase tiene f esp = 3,2. ¿Qué hacés?', op: ['La elimino', 'La uno con una contigua', 'La multiplico por 2', 'Nada, alcanza con el 80 %'], ok: 1, exp: 'En bondad de ajuste todas deben tener f esp ≥ 5.' },
    { q: 'H0: X ~ Normal(μ = 30; σ² = 16). Para estandarizar uso…', op: ['σ = 16', 'σ = 4', 'σ = 8', 'σ = 256'], ok: 1, exp: 'σ = √16 = 4.' },
  ],
},

/* ---------------------------------------------------------------- U10 */
{
  id: 'u10', parcial: 2, n: '10',
  titulo: 'ANOVA de un factor y Tukey',
  bajada: 'Comparar 3 o más medias a la vez. Completar la tabla del ANOVA, decidir con F y leer las letras de Tukey en InfoStat.',
  tiempo: '80 min',
  temas: [
    'Identifico variable respuesta y factor (k niveles)',
    'Planteo H0: todas las medias iguales; H1: al menos una distinta',
    'Conozco los supuestos (normalidad, independencia, homocedasticidad)',
    'Completo la tabla: SCT = SCE + SCD, gl y CM = SC/gl',
    'Calculo F = CME/CMD y decido (cola derecha)',
    'Sé cuándo tiene sentido Tukey',
    'Leo las letras y la DMS de Tukey en InfoStat',
  ],
  idea: R`
    <p>Es la generalización de comparar dos medias a <strong>tres o más grupos</strong>. Hay una variable <strong>respuesta</strong> numérica y un <strong>factor</strong> categórico que define los grupos.</p>
    <p>La idea del nombre: se analiza la <strong>varianza</strong> para hablar de <strong>medias</strong>. Si la variabilidad <em>entre</em> grupos (qué tan separadas están las medias) es mucho mayor que la variabilidad <em>dentro</em> de los grupos, F es grande y las medias difieren.</p>
    <p>En el parcial casi siempre te dan la <strong>tabla incompleta</strong>. Se resuelve con tres relaciones: SCT = SCE + SCD; gl total = gl entre + gl dentro; CM = SC/gl.</p>`,
  teoria: R`
    <h4>Hipótesis</h4>
    <p>H0: μ₁ = μ₂ = … = μ_k. H1: <strong>existe al menos un par</strong> con μᵢ ≠ μⱼ (no “todas distintas”).</p>
    <h4>Supuestos</h4>
    <ul><li>Normalidad en cada grupo (QQ-plot).</li><li>Independencia (por el diseño).</li><li>Varianzas iguales / homocedasticidad (boxplots por grupo).</li></ul>
    <h4>Tabla del ANOVA</h4>
    <div class="tbl-wrap"><table class="data lite">
      <tr><th>Fuente</th><th>SC</th><th>gl</th><th>CM</th><th>F</th></tr>
      <tr><td>Entre (Modelo / factor)</td><td>SCE</td><td>k − 1</td><td>SCE/(k − 1)</td><td>CME/CMD</td></tr>
      <tr><td>Dentro (Error)</td><td>SCD</td><td>n_T − k</td><td>SCD/(n_T − k)</td><td></td></tr>
      <tr><td>Total</td><td>SCT</td><td>n_T − 1</td><td></td><td></td></tr>
    </table></div>
    <h4>Tukey (pruebas a posteriori)</h4>
    <ul>
      <li><strong>Sólo si el ANOVA rechaza H0.</strong> Si no, “no tiene sentido una prueba a posteriori”.</li>
      <li>Compara todos los pares controlando el error global (hacer muchas t sueltas inflaría α).</li>
      <li>Dos medias difieren si su distancia supera la <strong>DMS</strong>.</li>
      <li>En InfoStat: <strong>grupos que comparten una letra no difieren</strong>. “Error” en el encabezado es el CMD.</li>
    </ul>
    <pre class="infostat">Test:Tukey Alfa=0,05 DMS=2,24402
Error: 2,0165 gl: 21
Marca Medias n  E.E.
4       5,82  6 0,58 A
3       6,42  6 0,58 A  B
2       7,45  6 0,58 A  B
1       8,27  7 0,54    B</pre>
    <p>Sólo la marca 4 y la 1 no comparten letra: son las únicas que difieren (8,27 − 5,82 = 2,45 &gt; DMS 2,244).</p>`,
  formulas: [
    { nombre: 'Sumas de cuadrados', tex: R`SCE = \sum_{i=1}^{k} n_i\left(\bar X_i-\bar{\bar X}\right)^2 \qquad SCD = \sum_{i=1}^{k}(n_i-1)\,S^2_i \qquad SCT = SCE + SCD`, simbolos: [['X̄ᵢ', 'Media del grupo i.'], ['X̿', 'Media general ponderada.'], ['Sᵢ²', 'Varianza muestral del grupo i.']] },
    { nombre: 'Cuadrados medios y F', tex: R`CME = \frac{SCE}{k-1} \qquad CMD = \frac{SCD}{n_T-k} \qquad F = \frac{CME}{CMD} \sim F_{k-1,\;n_T-k}`, simbolos: [['k', 'Cantidad de grupos.'], ['n_T', 'Total de observaciones.']] },
    { nombre: 'Tukey', tex: R`DMS = q_{\alpha;\,k;\,n_T-k}\sqrt{\frac{CMD}{n}} \qquad |\bar X_i - \bar X_j| &gt; DMS \Rightarrow \text{difieren}`, simbolos: [['q', 'Rango estudentizado (lo da el software).'], ['n', 'Datos por grupo.']] },
    { nombre: 'R² del ANOVA', tex: R`R^2 = \frac{SCE}{SCT}`, simbolos: [['R²', 'Proporción de la variabilidad explicada por el factor.']] },
  ],
  receta: [
    R`<p><strong>Variables:</strong> respuesta (numérica) y factor (k niveles). n_T.</p>`,
    R`<p><strong>Hipótesis.</strong></p>`,
    R`<p><strong>Completá la tabla:</strong> gl primero, después SC que falten por suma o resta, después CM y F.</p>`,
    R`<p><strong>Decidí:</strong> F crítico (k − 1; n_T − k) y p-valor de cola derecha.</p>`,
    R`<p><strong>Tukey sólo si rechazaste:</strong> leé letras, justificá con la DMS si piden.</p>`,
    R`<p><strong>Concluí:</strong> qué grupo es mejor y si se diferencia de los demás.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Métodos de enseñanza', fuente: 'Guía G8 · ejercicio 1 · verificado',
      enunciado: R`<p>3 métodos, 24 estudiantes (8 por curso). CM entre = 323,792; gl dentro = 21; SC total = 1469,958; p = 0,002. Completar y decidir.</p>`,
      pasos: [
        R`<p>gl: entre 2, dentro 21, total 23.</p>`,
        R`<p>SC entre = 323,792·2 = 647,584. SC dentro = 1469,958 − 647,584 = 822,374. CM dentro = 39,161.</p>`,
        R`<p>F = 323,792/39,161 = <strong>8,27</strong>. Crítico F(2; 21) = 3,467. p = 0,002.</p>`,
      ],
      grafico: { dist: 'F', df1: 2, df2: 21, tail: 'right', alpha: 0.05, obs: 8.27, label: 'Con 2 gl en el numerador la F no tiene “joroba”: baja desde el inicio.' },
      conclusion: R`Se rechaza H0: el método afecta el puntaje medio. Tiene sentido Tukey para saber cuál difiere.`,
    },
    {
      titulo: 'Configuración de la base (con Tukey)', fuente: 'Guía G8 · ejercicio 3 · verificado',
      enunciado: R`<p>3 configuraciones × 6 mediciones. SC entre = 38,20; SC dentro = 1,54 (15 gl). NS 1 %. Tukey: A 5,33 (A), C 6,67 (B), B 8,87 (C); DMS 0,48.</p>`,
      pasos: [
        R`<p>SCT = 39,74. CM entre = 19,10; CM dentro = 0,1027. F = <strong>186,0</strong>.</p>`,
        R`<p>Crítico F(2; 15; 0,01) = 6,359 → rechazo; p &lt; 0,0001.</p>`,
        R`<p>Cada configuración tiene una letra distinta: las tres difieren.</p>`,
      ],
      conclusion: R`La configuración afecta el tiempo de carga. La A es la más rápida (5,33 s), luego C y la más lenta B.`,
    },
  ],
  errores: [
    'Escribir H1 como “todas las medias son distintas”.',
    'Hacer Tukey cuando el ANOVA no rechazó.',
    'Confundir CMD con SCD (el “Error” de Tukey es el CMD).',
    'Leer las letras al revés: compartir letra = NO difieren.',
  ],
  quiz: [
    { q: '5 grupos de 6 datos cada uno. ¿Gl dentro?', op: ['4', '25', '29', '30'], ok: 1, exp: 'n_T − k = 30 − 5 = 25.' },
    { q: 'En Tukey, grupo X tiene “A B” y grupo Y tiene “B”. Entonces…', op: ['Difieren', 'No difieren', 'Depende de la DMS', 'X es mayor'], ok: 1, exp: 'Comparten la letra B: no difieren significativamente.' },
    { q: 'El ANOVA da p = 0,34. ¿Tiene sentido Tukey?', op: ['Sí, siempre', 'No', 'Sólo si k > 3', 'Sólo con α = 0,10'], ok: 1, exp: 'Si no se rechaza H0 no hay diferencias que buscar.' },
  ],
},

/* ---------------------------------------------------------------- U11 */
{
  id: 'u11', parcial: 2, n: '11',
  titulo: 'Correlación',
  bajada: 'Fuerza y sentido de la relación lineal entre dos variables numéricas. Coeficiente r y matriz de correlación de InfoStat.',
  tiempo: '35 min',
  temas: [
    'Verifico que ambas variables sean cuantitativas',
    'Leo un diagrama de dispersión',
    'Calculo r con Sxy, Sxx y Syy',
    'Interpreto signo y fuerza de r',
    'Leo la matriz de InfoStat (r abajo, p arriba)',
    'Conozco las limitaciones (no implica causa, sólo lineal)',
  ],
  idea: R`
    <p>Antes de una regresión, mirás si dos variables numéricas <strong>se mueven juntas en línea recta</strong>. El coeficiente r va de −1 a 1: el <strong>signo</strong> da el sentido y el <strong>valor absoluto</strong> la fuerza.</p>
    <p>Siempre se interpreta junto con el gráfico: una relación curva fuerte puede dar r ≈ 0.</p>`,
  teoria: R`
    <ul>
      <li>r &gt; 0: suben juntas. r &lt; 0: una sube y la otra baja.</li>
      <li>|r| cerca de 1: fuerte; cerca de 0: débil (lineal).</li>
      <li><strong>No prueba causa y efecto.</strong></li>
      <li><strong>Matriz de InfoStat:</strong> debajo de la diagonal los r, arriba los p-valores de H0: ρ = 0.</li>
      <li>“La variable que mejor correlaciona” = la de mayor |r| con la respuesta, sin importar el signo.</li>
    </ul>`,
  formulas: [
    { nombre: 'Sumas de productos', tex: R`S_{xy} = \sum x_iy_i - \frac{(\sum x_i)(\sum y_i)}{n} \quad S_{xx} = \sum x_i^2 - \frac{(\sum x_i)^2}{n} \quad S_{yy} = \sum y_i^2 - \frac{(\sum y_i)^2}{n}`, simbolos: [['S_xy', 'Base de la covarianza.']] },
    { nombre: 'Coeficiente de Pearson', tex: R`r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}} \qquad -1 \le r \le 1`, simbolos: [['r', 'Correlación muestral.']] },
    { nombre: 'Prueba de ρ = 0', tex: R`T = \frac{r\sqrt{n-2}}{\sqrt{1-r^2}} \sim t_{n-2}`, simbolos: [['ρ', 'Correlación poblacional.']] },
  ],
  receta: [
    R`<p>Chequeá que ambas sean cuantitativas y mirá el diagrama de dispersión.</p>`,
    R`<p>Calculá las sumas: Σx, Σy, Σxy, Σx², Σy².</p>`,
    R`<p>Sxy, Sxx, Syy y r.</p>`,
    R`<p>Interpretá signo y fuerza en el contexto.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Notas de matemática y estadística', fuente: 'Ejemplo de la clase 9 · verificado con InfoStat',
      enunciado: R`<p>10 estudiantes. Σx = 59,5; Σy = 67; Σxy = 456,86; Σx² = 418,19; Σy² = 507,26.</p>`,
      pasos: [
        R`<p>Sxy = 456,86 − 59,5·67/10 = 58,21.</p>`,
        R`<p>Sxx = 418,19 − 59,5²/10 = 64,165 · Syy = 507,26 − 67²/10 = 58,36.</p>`,
        R`<p>r = 58,21/√(64,165·58,36) = <strong>0,951</strong>.</p>`,
      ],
      conclusion: R`Correlación lineal positiva y fuerte: a mejor nota en matemática, mejor nota en estadística.`,
    },
  ],
  errores: [
    'Elegir la variable con r más grande con signo, en vez de |r|.',
    'Decir que una variable “causa” la otra.',
    'Interpretar r sin mirar el gráfico.',
  ],
  quiz: [
    { q: 'r = −0,92 entre horas de juego y nota. Es una relación…', op: ['Débil negativa', 'Fuerte negativa', 'Fuerte positiva', 'Nula'], ok: 1, exp: 'Signo negativo, |r| cerca de 1.' },
    { q: 'En la matriz de InfoStat, arriba de la diagonal aparecen…', op: ['Los r', 'Los p-valores', 'Las covarianzas', 'Los R²'], ok: 1, exp: 'Abajo r, arriba p.' },
  ],
},

/* ---------------------------------------------------------------- U12 */
{
  id: 'u12', parcial: 2, n: '12',
  titulo: 'Regresión lineal simple',
  bajada: 'Recta de mínimos cuadrados, interpretación de β₀ y β₁, R², pruebas t y F, supuestos y predicción dentro del rango.',
  tiempo: '80 min',
  temas: [
    'Calculo b₁ = Sxy/Sxx y b₀ = ȳ − b₁x̄',
    'Interpreto la pendiente en el contexto',
    'Calculo e interpreto R²',
    'Leo las tres tablas de InfoStat',
    'Pruebo H0: β₁ = 0 (t bilateral) y el F del modelo',
    'Reviso supuestos con residuos',
    'Predigo sólo dentro del rango observado de X',
  ],
  idea: R`
    <p>La regresión pone una <strong>recta</strong> que resume cómo cambia Y cuando cambia X, y sirve para <strong>predecir</strong>. Es la que minimiza la suma de los residuos al cuadrado (mínimos cuadrados).</p>
    <p>La pendiente es lo más importante: <em>por cada unidad más de X, Y cambia en promedio b₁ unidades</em>. R² dice qué proporción de la variabilidad de Y explica la recta.</p>`,
  teoria: R`
    <h4>Las tres tablas de InfoStat</h4>
    <ol>
      <li><strong>Análisis de regresión lineal:</strong> n, R², R² aj, ECMP, AIC, BIC.</li>
      <li><strong>Coeficientes de regresión:</strong> Est. (b₀ y b₁), E.E., T, p-valor, y a veces VIF.</li>
      <li><strong>Cuadro de Análisis de la Varianza:</strong> SC Modelo, SC Error, F y p del modelo.</li>
    </ol>
    <h4>Pruebas</h4>
    <ul>
      <li><strong>t de cada coeficiente:</strong> H0: β = 0 vs H1: β ≠ 0. <strong>Bilateral</strong> (la excepción del 2do parcial).</li>
      <li><strong>F del modelo:</strong> H0: β₁ = 0 (el modelo no explica). En simple, F = T².</li>
    </ul>
    <h4>Supuestos (sobre los residuos)</h4>
    <ul><li>Normalidad (QQ-plot de residuos).</li><li>Varianza constante (residuos vs predichos sin forma de embudo).</li><li>Independencia.</li><li>Linealidad.</li></ul>
    <div class="callout"><span class="meta">Siempre en el parcial</span><p>Antes de predecir, mirá en <strong>Medidas resumen</strong> el mínimo y máximo de X. Si el valor está afuera es <strong>extrapolación</strong>: reportalo con esa advertencia.</p></div>`,
  formulas: [
    { nombre: 'Recta de mínimos cuadrados', tex: R`\hat y = b_0 + b_1 x \qquad b_1 = \frac{S_{xy}}{S_{xx}} \qquad b_0 = \bar y - b_1\,\bar x`, simbolos: [['b₁', 'Pendiente: cambio medio de Y por unidad de X.'], ['b₀', 'Ordenada: valor de Y cuando X = 0 (puede no tener sentido).']] },
    { nombre: 'Descomposición y R²', tex: R`SCT = S_{yy} = SC_{Mod} + SC_{Err} \qquad R^2 = \frac{SC_{Mod}}{SCT} = r^2 \qquad CME = \frac{SC_{Err}}{n-2}`, simbolos: [['R²', 'Proporción explicada.'], ['CME', 'Varianza residual estimada.']] },
    { nombre: 'Prueba de la pendiente', tex: R`T = \frac{b_1}{EE(b_1)} \sim t_{n-2} \qquad EE(b_1) = \sqrt{\frac{CME}{S_{xx}}} \qquad F = \frac{CM_{Mod}}{CME} = T^2`, simbolos: [['EE', 'Error estándar del coeficiente.']] },
  ],
  receta: [
    R`<p><strong>Variables:</strong> Y (respuesta) y X (explicativa). Mirá el gráfico y r.</p>`,
    R`<p><strong>Ecuación:</strong> b₁ y b₀ (o leelos de la columna Est.).</p>`,
    R`<p><strong>Interpretá</strong> b₁ en palabras con unidades.</p>`,
    R`<p><strong>Significación:</strong> t de b₁ (bilateral) y F del modelo.</p>`,
    R`<p><strong>R²</strong> en porcentaje y supuestos.</p>`,
    R`<p><strong>Predicción</strong> dentro del rango de X.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Horas de estudio y nota', fuente: 'Ejercicio nuevo · verificado con scipy',
      enunciado: R`<p>10 estudiantes. Horas (x): 2, 4, 5, 6, 8, 9, 11, 12, 14, 15. Nota (y): 4,8 · 4,6 · 6,1 · 5,7 · 7,4 · 6,6 · 8,3 · 7,6 · 9,8 · 9,0. Ecuación, interpretación, R², significación y predicción para 10 h.</p>`,
      pasos: [
        R`<p>x̄ = 8,6; ȳ = 6,99. Sxx = 172,4; Sxy = 64,86; Syy = 27,309.</p>`,
        R`<p>b₁ = 64,86/172,4 = <strong>0,376</strong>; b₀ = 6,99 − 0,376·8,6 = <strong>3,755</strong>.</p>`,
        R`<p>r = 0,945 → <strong>R² = 0,894</strong>.</p>`,
        R`<p>SC Err = 2,908; CME = 0,363; EE(b₁) = 0,0459; T = <strong>8,19</strong> con 8 gl; p &lt; 0,0001. F = 67,1.</p>`,
        R`<p>ŷ(10) = 3,755 + 0,376·10 = <strong>7,52</strong> (10 está dentro de [2; 15]).</p>`,
      ],
      grafico: { dist: 't', df1: 8, tail: 'two', alpha: 0.05, obs: 8.19 },
      conclusion: R`Nota = 3,755 + 0,376·Horas. Cada hora extra de estudio sube la nota media 0,38 puntos; las horas explican el 89 % de la variabilidad. Con 10 h se predice 7,5.`,
    },
  ],
  errores: [
    'Hacer unilateral la prueba t del coeficiente.',
    'Interpretar b₀ cuando X = 0 no tiene sentido o está fuera del rango.',
    'Predecir fuera del rango observado sin advertirlo.',
    'Confundir R² con r.',
  ],
  quiz: [
    { q: 'ŷ = 12 + 3,5x. Si x sube 2 unidades, ŷ…', op: ['Sube 3,5', 'Sube 7', 'Sube 15,5', 'Sube 24'], ok: 1, exp: '2 × 3,5 = 7.' },
    { q: 'R² = 0,64. ¿r puede ser…?', op: ['0,64', '−0,8', '0,41', '0,32'], ok: 1, exp: 'r = ±√0,64 = ±0,8; el signo es el de la pendiente.' },
    { q: 'La prueba t de β₁ en InfoStat es…', op: ['Unilateral derecha', 'Unilateral izquierda', 'Bilateral', 'Depende del signo'], ok: 2, exp: 'H1: β₁ ≠ 0.' },
  ],
},

/* ---------------------------------------------------------------- U13 */
{
  id: 'u13', parcial: 2, n: '13',
  titulo: 'Regresión lineal múltiple',
  bajada: 'Varias X a la vez. Interpretar coeficientes “a igual resto”, R² ajustado, VIF, variables dummy y elegir el mejor modelo.',
  tiempo: '90 min',
  temas: [
    'Escribo la ecuación del modelo a partir de la salida',
    'Interpreto cada coeficiente manteniendo constantes las demás',
    'Uso R² ajustado para comparar modelos',
    'Leo VIF (multicolinealidad) y Cp de Mallows',
    'Interpreto variables dummy e interacciones',
    'Elijo el mejor modelo (R² aj, ECMP, AIC, BIC, significación)',
    'Predigo con cuidado de no extrapolar',
  ],
  idea: R`
    <p>Igual que la simple, pero con <strong>varias explicativas</strong>. Cada coeficiente se interpreta <strong>“manteniendo constantes las demás variables”</strong>.</p>
    <p>El ejercicio típico (parcial 2C-2024): te dan las salidas de InfoStat de 3 o 4 modelos y tenés que escribir la ecuación, interpretar, calcular R² o R² aj, decir qué es una dummy y <strong>elegir el mejor modelo</strong>.</p>`,
  teoria: R`
    <h4>Cómo elegir el mejor modelo</h4>
    <ol>
      <li>Que el modelo sea significativo (p del F &lt; α).</li>
      <li>Que <strong>todos sus coeficientes</strong> sean significativos (p de cada T &lt; α).</li>
      <li>Mayor <strong>R² aj</strong> (no R²: el R² siempre sube al agregar variables).</li>
      <li>Menor <strong>ECMP, AIC, BIC</strong>.</li>
      <li>Ante empate, el más simple.</li>
    </ol>
    <h4>VIF (multicolinealidad)</h4>
    <p>Mide cuánto se superpone una X con las demás. VIF &gt; 10 indica multicolinealidad fuerte: los coeficientes se vuelven inestables.</p>
    <h4>Variables dummy</h4>
    <p>Una variable categórica entra como 0/1. El coeficiente es la diferencia media respecto de la <strong>categoría de referencia</strong>, a igual resto. Una <strong>interacción</strong> dummy × X permite pendientes distintas por grupo.</p>`,
  formulas: [
    { nombre: 'Modelo', tex: R`\hat y = b_0 + b_1x_1 + b_2x_2 + \dots + b_kx_k`, simbolos: [['bⱼ', 'Cambio medio de Y por unidad de xⱼ, a igual resto.']] },
    { nombre: 'R² y R² ajustado', tex: R`R^2 = \frac{SC_{Mod}}{SCT} \qquad R^2_{aj} = 1 - \frac{SC_{Err}/(n-k-1)}{SCT/(n-1)}`, simbolos: [['k', 'Cantidad de variables explicativas.']] },
    { nombre: 'F del modelo', tex: R`F = \frac{SC_{Mod}/k}{SC_{Err}/(n-k-1)} \sim F_{k,\;n-k-1}`, simbolos: [['H0', 'β₁ = … = β_k = 0.']] },
  ],
  receta: [
    R`<p><strong>Ecuación</strong> con la columna Est. de cada modelo.</p>`,
    R`<p><strong>Significación:</strong> F del modelo y T de cada coeficiente.</p>`,
    R`<p><strong>Interpretá</strong> coeficientes “a igual resto”; dummy contra la referencia.</p>`,
    R`<p><strong>Compará</strong> R² aj, ECMP, AIC, BIC y VIF en una tablita.</p>`,
    R`<p><strong>Elegí y predecí</strong>, chequeando el rango de cada X.</p>`,
  ],
  ejemplos: [
    {
      titulo: 'Presión arterial (4 modelos)', fuente: 'Guía G9 · RLM · verificado',
      enunciado: R`<p>Modelos para PA: (1) Edad, FC, Peso, Altura · (2) Edad, Peso, Altura · (3) Edad, Altura · (4) Peso, Balanza, interacción. Elegir el mejor y predecir.</p>`,
      pasos: [
        R`<div class="tbl-wrap"><table class="data"><tr><th>Modelo</th><th>R² aj</th><th>¿Todos los β sig.?</th></tr><tr><td>1</td><td>0,963</td><td>No (FC p = 0,96)</td></tr><tr class="hl"><td>2</td><td>0,966</td><td>Sí</td></tr><tr><td>3</td><td>0,949</td><td>Sí</td></tr><tr><td>4</td><td>0,222</td><td>No (modelo no sig.)</td></tr></table></div>`,
        R`<p>Modelo 2: \(\widehat{PA} = 258{,}733 + 0{,}871\,\text{Edad} - 0{,}561\,\text{Peso} - 78{,}020\,\text{Altura}\). Menor ECMP y AIC.</p>`,
        R`<p>Altura: cada cm más baja la PA media 0,78 unidades, a igual edad y peso.</p>`,
        R`<p>Modelo 4: VIF de 184 y 179 → multicolinealidad fuerte; se descarta.</p>`,
        R`<p>Predicción (27 años, 79 kg, 1,61 m): 112,3, pero edad y peso están <strong>fuera del rango</strong>: extrapolación.</p>`,
      ],
      conclusion: R`Mejor modelo: el 2 (R² aj = 0,966, todos los coeficientes significativos). La predicción de 112,3 se reporta con la advertencia de extrapolación.`,
    },
  ],
  errores: [
    'Elegir por R² en vez de R² ajustado.',
    'Interpretar un coeficiente sin decir “a igual resto”.',
    'Quedarse con un modelo que tiene coeficientes no significativos.',
    'No advertir la extrapolación al predecir.',
  ],
  quiz: [
    { q: 'Al agregar una variable irrelevante al modelo, el R²…', op: ['Baja', 'Sube o queda igual', 'Siempre baja el R² aj', 'No cambia nada'], ok: 1, exp: 'El R² nunca baja al agregar variables; por eso se usa el R² aj.' },
    { q: 'VIF = 45 en una variable indica…', op: ['Buen ajuste', 'Multicolinealidad fuerte', 'Que es significativa', 'Heterocedasticidad'], ok: 1, exp: 'VIF > 10: se superpone mucho con las demás X.' },
    { q: 'Dummy “Turno_Noche” con coeficiente 4,2 (referencia: día) significa…', op: ['De noche Y es 4,2 veces mayor', 'De noche Y es 4,2 unidades mayor en promedio, a igual resto', 'La noche explica el 4,2 %', 'Nada, las dummies no se interpretan'], ok: 1, exp: 'Es la diferencia media con la categoría de referencia.' },
  ],
}
);
})();
