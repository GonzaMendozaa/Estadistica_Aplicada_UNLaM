/* =========================================================================
   MODELOS DE PARCIAL RESUELTOS
   Para agregar uno nuevo: copiá un objeto y cambiá id, datos y ejercicios.
   Cuando mandes un parcial en el hilo del proyecto, se agrega acá resuelto.
   ========================================================================= */
(function () {
const R = String.raw;
window.MODELOS = [

/* ------------------------------------------------------------- P1 · A */
{
  id: 'p1-a', parcial: 1, codigo: 'P1·A',
  titulo: 'Modelo de práctica 1er parcial · A',
  descripcion: 'Misma estructura que los 1eros parciales: boxplot y medidas, prueba F, comparación de medias, bayesiana y conjuntas. Ejercicios nuevos con números verificados.',
  origen: 'Armado con el formato de los parciales de la cátedra',
  minutos: 120,
  tags: ['descriptiva', 'prueba F', 'caso 4', 'bayesiana', 'apareadas', 'conjuntas'],
  ejercicios: [
    {
      titulo: 'Ejercicio 1 · Dos proveedores de servicio cloud', puntos: 35, minutos: 40,
      enunciado: R`
        <p>Se registró el tiempo de respuesta (ms) de una API alojada en dos proveedores. La salida de <em>Medidas resumen</em> de InfoStat es:</p>
        <pre class="infostat">Proveedor  n   Media  D.E.  Mín  Q1   Mediana  Q3    Máx
A          40  48,2   8,4   38   42   46,5     53    71
B          36  50,1   4,6   41   47   50,4     53,5  58</pre>
        <p>a) Describí y compará ambas distribuciones (posición, dispersión, forma y atípicos) como si tuvieras sus boxplots.</p>
        <p>b) Suponiendo normalidad, ¿puede afirmarse con NS 5 % que las varianzas son distintas?</p>
        <p>c) Con lo obtenido en b), ¿hay diferencia entre los tiempos medios? NS 5 %.</p>`,
      pasos: [
        R`<p><strong>a) Posición.</strong> A tiene menor mediana (46,5 contra 50,4 ms) y menor media.</p>`,
        R`<p><strong>Dispersión.</strong> RI_A = 53 − 42 = <strong>11</strong>; RI_B = 53,5 − 47 = <strong>6,5</strong>. A es bastante más variable (también S: 8,4 contra 4,6).</p>`,
        R`<p><strong>Atípicos.</strong> A: L_S = 53 + 1,5·11 = 69,5 → el máximo <strong>71 es atípico</strong>; L_I = 25,5. B: L_I = 37,25 y L_S = 63,25 → sin atípicos.</p>`,
        R`<p><strong>Forma.</strong> A: media 48,2 &gt; mediana 46,5 → <strong>asimétrica a derecha</strong>. B: media 50,1 &lt; mediana 50,4 → <strong>asimétrica a izquierda</strong> (leve).</p>`,
        R`<p><strong>b)</strong> X = tiempo en A, Y = tiempo en B, normales e independientes. H0: σ²_A = σ²_B · H1: σ²_A ≠ σ²_B.</p>`,
        R`<p>F = 8,4²/4,6² = 70,56/21,16 = <strong>3,335</strong> ~ F(39; 35). Li = 0,522 · Ls = 1,937.</p>`,
        R`<p>3,335 &gt; 1,937 → zona de rechazo. p = 2·P(F ≥ 3,335) = <strong>0,0005</strong>.</p>`,
        R`<p><strong>c)</strong> Varianzas distintas y muestras grandes (40 y 36) → <strong>caso 4</strong>. H0: μ_A = μ_B · H1: μ_A ≠ μ_B.</p>`,
        R`<p>z = (48,2 − 50,1)/√(70,56/40 + 21,16/36) = −1,9/1,534 = <strong>−1,24</strong>. Críticos ±1,96. p = <strong>0,215</strong>.</p>`,
      ],
      grafico: { dist: 'F', df1: 39, df2: 35, tail: 'two', alpha: 0.05, obs: 3.335, label: 'Inciso b: F obs = 3,335 cae a la derecha de Ls = 1,937.' },
      conclusion: R`a) A tiene menor tiempo típico pero es más variable, asimétrica a derecha y con un atípico (71 ms); B es más homogénea. b) Hay evidencia para afirmar que las varianzas difieren. c) No hay evidencia de que los tiempos medios difieran: los proveedores se distinguen en variabilidad, no en media. Si buscás estabilidad, B.`,
    },
    {
      titulo: 'Ejercicio 2 · Estimación bayesiana de defectuosos', puntos: 25, minutos: 30,
      enunciado: R`<p>Un laboratorio quiere estimar la proporción p de placas defectuosas de un lote. No tiene información previa. Inspecciona 20 placas y encuentra 2 defectuosas.</p>
        <p>a) Encontrá e identificá la distribución a posteriori de p. b) Estimá p con la media y con la moda. c) Calculá la probabilidad de que la proporción de defectuosas sea menor al 5 %. d) Da un intervalo de credibilidad del 95 %.</p>`,
      pasos: [
        R`<p>R = placas defectuosas en 20; R ~ Bin(20, p); r = 2. A priori p ~ U(0,1).</p>`,
        R`<p>\[ f(p \mid \text{datos}) = \frac{\binom{20}{2} p^2(1-p)^{18}\cdot 1}{\int_0^1 \binom{20}{2} p^2(1-p)^{18}\,dp} = C\,p^2(1-p)^{18} \]</p>`,
        R`<p>Es una <strong>Beta(3, 19)</strong>. C = 21!/(2!·18!) = 21·20·19/2 = <strong>3990</strong>.</p>`,
        R`<p>E(p) = 3/22 = <strong>0,136</strong>. Mo(p) = 2/20 = <strong>0,10</strong> (igual a la clásica r/n).</p>`,
        R`<p>\(P(p &lt; 0{,}05) = \int_0^{0{,}05} 3990\,p^2(1-p)^{18}\,dp = \mathbf{0{,}085}\).</p>`,
        R`<p>Percentiles 2,5 % y 97,5 % de la Beta(3, 19): <strong>[0,031 ; 0,304]</strong>.</p>`,
      ],
      conclusion: R`Se estima que el 13,6 % de las placas es defectuosa (moda 10 %). La probabilidad de que la proporción sea menor al 5 % es apenas 0,085. Con 95 % de credibilidad, p está entre 3,1 % y 30,4 %.`,
    },
    {
      titulo: 'Ejercicio 3 · Optimización de endpoints', puntos: 25, minutos: 30,
      enunciado: R`<p>Se midió la latencia (ms) de 8 endpoints antes y después de una optimización:</p>
        <div class="tbl-wrap"><table class="data"><tr><th>Endpoint</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>Antes</td><td>142</td><td>155</td><td>138</td><td>160</td><td>149</td><td>151</td><td>147</td><td>158</td></tr><tr><td>Después</td><td>131</td><td>150</td><td>136</td><td>149</td><td>147</td><td>140</td><td>145</td><td>149</td></tr></table></div>
        <p>Suponiendo normalidad, ¿la optimización redujo la latencia media? NS 5 %. Completá la tabla de supuestos.</p>`,
      pasos: [
        R`<p>Supuestos: normal sí; independientes <strong>no</strong> (mismos endpoints); varianzas desconocidas → <strong>caso 3</strong>.</p>`,
        R`<p>D = antes − después: 11, 5, 2, 11, 2, 11, 2, 9. D̄ = <strong>6,625</strong>; S_D = <strong>4,307</strong>.</p>`,
        R`<p>H0: μ_D ≤ 0 · H1: μ_D &gt; 0 (unilateral derecha). Crítico t(7; 0,95) = 1,895.</p>`,
        R`<p>t = 6,625/(4,307/√8) = 6,625/1,523 = <strong>4,35</strong>. p = <strong>0,0017</strong>.</p>`,
      ],
      grafico: { dist: 't', df1: 7, tail: 'right', alpha: 0.05, obs: 4.35 },
      conclusion: R`Hay evidencia suficiente para rechazar H0: la optimización redujo la latencia media (en promedio 6,6 ms por endpoint).`,
    },
    {
      titulo: 'Ejercicio 4 · Distribución conjunta', puntos: 15, minutos: 20,
      enunciado: R`<p>Sea \(f(x,y) = k(x + y)\) para \(0 \le x \le 1,\ 0 \le y \le 1\). a) Hallá k. b) Marginal de X. c) \(P(Y &lt; 0{,}5 \mid X = 0{,}5)\). d) ¿Son independientes?</p>`,
      pasos: [
        R`<p>\(\int_0^1\!\int_0^1 k(x+y)\,dy\,dx = k\left(\tfrac12 + \tfrac12\right) = k = 1\) → <strong>k = 1</strong>.</p>`,
        R`<p>\(f(x) = \int_0^1 (x+y)\,dy = x + \tfrac12\), para 0 ≤ x ≤ 1.</p>`,
        R`<p>\(f(y \mid x) = \dfrac{x+y}{x+\frac12}\). Con x = 0,5: \(f(y \mid 0{,}5) = 0{,}5 + y\).</p>`,
        R`<p>\(P = \int_0^{0{,}5}(0{,}5 + y)\,dy = 0{,}25 + 0{,}125 = \mathbf{0{,}375}\).</p>`,
        R`<p>\(f(y) = y + \tfrac12\). \(f(x)f(y) = (x+\tfrac12)(y+\tfrac12) \ne x + y\) → <strong>no son independientes</strong> (aunque el recinto sea un cuadrado).</p>`,
      ],
      conclusion: R`k = 1; f(x) = x + ½; P(Y < 0,5 | X = 0,5) = 0,375. No son independientes porque la conjunta no se factoriza.`,
    },
  ],
},

/* ------------------------------------------------------------- P2 · A */
{
  id: 'p2-a', parcial: 2, codigo: 'P2·A',
  titulo: 'Modelo de práctica 2do parcial · A',
  descripcion: 'Contingencia, bondad de ajuste Poisson, ANOVA con Tukey y regresión simple leyendo salidas de InfoStat. Ejercicios nuevos con números verificados.',
  origen: 'Armado con el formato del parcial 2C-2024',
  minutos: 120,
  tags: ['χ² independencia', 'bondad de ajuste', 'ANOVA', 'Tukey', 'regresión', 'InfoStat'],
  ejercicios: [
    {
      titulo: 'Ejercicio 1 · Sistema operativo y tipo de incidente', puntos: 25, minutos: 30,
      enunciado: R`<p>Una mesa de ayuda clasificó 220 incidentes según el sistema operativo del equipo y el tipo de incidente:</p>
        <div class="tbl-wrap"><table class="data"><tr><th></th><th>Red</th><th>Hardware</th><th>Software</th></tr><tr><td>Windows</td><td>38</td><td>22</td><td>40</td></tr><tr><td>Linux</td><td>27</td><td>35</td><td>58</td></tr></table></div>
        <p>a) Explicitá variables e hipótesis. b) Construí la tabla de esperadas y verificá la condición. c) ¿El tipo de incidente depende del sistema operativo? NS 5 %.</p>`,
      pasos: [
        R`<p>X = sistema operativo (2 categorías); Y = tipo de incidente (3). H0: X e Y independientes · H1: no lo son.</p>`,
        R`<p>Totales: filas 100 y 120; columnas 65, 57, 98; n = 220.</p>`,
        R`<div class="tbl-wrap"><table class="data"><tr><th>f esp</th><th>Red</th><th>Hardware</th><th>Software</th></tr><tr><td>Windows</td><td>29,55</td><td>25,91</td><td>44,55</td></tr><tr><td>Linux</td><td>35,45</td><td>31,09</td><td>53,45</td></tr></table></div><p>Todas ≥ 5: la prueba es válida.</p>`,
        R`<p>Aportes: Windows-Red <strong>2,419</strong> · Windows-Hard 0,590 · Windows-Soft 0,464 · Linux-Red <strong>2,016</strong> · Linux-Hard 0,491 · Linux-Soft 0,387.</p>`,
        R`<p>D² = <strong>6,367</strong>. gl = (2 − 1)(3 − 1) = 2. Crítico 5,991. p = <strong>0,041</strong>.</p>`,
      ],
      grafico: { dist: 'chi2', df1: 2, tail: 'right', alpha: 0.05, obs: 6.367 },
      conclusion: R`Hay evidencia suficiente para rechazar H0: el tipo de incidente depende del sistema operativo. La mayor diferencia está en los incidentes de red: Windows tiene más de los esperados (38 contra 29,6) y Linux menos.`,
    },
    {
      titulo: 'Ejercicio 2 · Pedidos fallidos por minuto (Poisson)', puntos: 25, minutos: 30,
      enunciado: R`<p>Se quiere saber si la cantidad de pedidos fallidos por minuto en un e-commerce sigue una Poisson de media 2. En 100 minutos se observó:</p>
        <div class="tbl-wrap"><table class="data"><tr><th>Fallidos</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5 o más</th></tr><tr><td>Minutos</td><td>22</td><td>20</td><td>24</td><td>14</td><td>8</td><td>12</td></tr></table></div>
        <p>a) Completá y organizá la tabla. b) Desarrollá el ensayo con NS 5 %. c) ¿Cambia la conclusión con NS 1 %?</p>`,
      pasos: [
        R`<p>X = pedidos fallidos por minuto. H0: X ~ Poisson(λ = 2) · H1: no sigue esa Poisson. λ dado → m = 0.</p>`,
        R`<div class="tbl-wrap"><table class="data"><tr><th>k</th><th>f obs</th><th>pᵢ</th><th>f esp</th><th>aporte</th></tr><tr><td>0</td><td>22</td><td>0,1353</td><td>13,53</td><td>5,297</td></tr><tr><td>1</td><td>20</td><td>0,2707</td><td>27,07</td><td>1,845</td></tr><tr><td>2</td><td>24</td><td>0,2707</td><td>27,07</td><td>0,348</td></tr><tr><td>3</td><td>14</td><td>0,1804</td><td>18,04</td><td>0,907</td></tr><tr><td>4</td><td>8</td><td>0,0902</td><td>9,02</td><td>0,116</td></tr><tr><td>≥ 5</td><td>12</td><td>0,0527</td><td>5,27</td><td>8,614</td></tr></table></div>`,
        R`<p>La última es “≥ 5” = 1 − P(X ≤ 4). Todas las esperadas son ≥ 5: <strong>no hace falta colapsar</strong>. K = 6.</p>`,
        R`<p>D² = <strong>17,13</strong>. gl = 6 − 1 − 0 = 5. Crítico 5 % = 11,07; p = <strong>0,0043</strong>.</p>`,
        R`<p>Con NS 1 %: crítico 15,09; 17,13 &gt; 15,09 y p &lt; 0,01 → también se rechaza.</p>`,
      ],
      grafico: { dist: 'chi2', df1: 5, tail: 'right', alpha: 0.05, obs: 17.13 },
      conclusion: R`Hay evidencia suficiente (al 5 % y al 1 %) para rechazar que los fallidos sigan una Poisson(2). Hay más minutos con 0 fallidos y con 5 o más de lo esperado: los datos están más dispersos que una Poisson.`,
    },
    {
      titulo: 'Ejercicio 3 · Configuraciones de caché (ANOVA)', puntos: 25, minutos: 30,
      enunciado: R`<p>Se midió el tiempo de respuesta (ms) de un servicio con 4 configuraciones de caché, 6 mediciones por configuración. Salida incompleta:</p>
        <pre class="infostat">F.V.            SC      gl   CM    F     p-valor
Configuración   75,90   ...  ...   ...   ...
Error           ...     20   ...
Total           171,90  ...

Test:Tukey Alfa=0,05 DMS=3,54
Error: 4,80 gl: 20
Config  Medias  n  E.E.
A       12,10   6  0,89  A
D       13,20   6  0,89  A
B       14,00   6  0,89  A  B
C       16,90   6  0,89     B</pre>
        <p>a) Variable respuesta, factor e hipótesis. b) Completá la tabla y decidí (NS 5 %). c) ¿Tiene sentido Tukey? d) ¿Qué configuración recomendarías?</p>`,
      pasos: [
        R`<p>Respuesta: tiempo de respuesta (ms). Factor: configuración de caché, k = 4. n_T = 24. H0: μ_A = μ_B = μ_C = μ_D · H1: al menos una media distinta.</p>`,
        R`<p>gl: entre 3, error 20, total 23. SC error = 171,90 − 75,90 = <strong>96,00</strong>.</p>`,
        R`<p>CM entre = 75,90/3 = <strong>25,30</strong>; CM error = 96/20 = <strong>4,80</strong> (coincide con “Error” de Tukey).</p>`,
        R`<p>F = 25,30/4,80 = <strong>5,27</strong>. Crítico F(3; 20) = 3,098. p = <strong>0,0077</strong> → rechazo.</p>`,
        R`<p>Sí tiene sentido Tukey. Sólo <strong>A–C</strong> (4,8) y <strong>D–C</strong> (3,7) superan la DMS 3,54. B–C = 2,9 y B–A = 1,9 no.</p>`,
      ],
      grafico: { dist: 'F', df1: 3, df2: 20, tail: 'right', alpha: 0.05, obs: 5.27 },
      conclusion: R`La configuración influye en el tiempo medio de respuesta (p = 0,0077). A, D y B no se diferencian entre sí; C es más lenta que A y D. Recomendaría A (menor media, 12,1 ms), aclarando que no se distingue significativamente de D ni de B.`,
    },
    {
      titulo: 'Ejercicio 4 · Usuarios concurrentes y uso de CPU', puntos: 25, minutos: 30,
      enunciado: R`<p>Se registró el uso de CPU (%) de un servidor según la cantidad de usuarios concurrentes (en cientos):</p>
        <pre class="infostat">Medidas resumen
Variable   n  Media  D.E.   Mín    Máx
Usuarios   8   4,50   2,45  1,00   8,00
CPU        8  37,25  13,58 18,00  58,00

Análisis de regresión lineal
Variable  N  R²    R² Aj
CPU       8  0,98  0,98

Coeficientes de regresión y estadísticos asociados
Coef      Est.   E.E.  T      p-valor
const     12,50  1,46   8,57  0,0001
Usuarios   5,50  0,29  19,05  <0,0001

Cuadro de Análisis de la Varianza (SC tipo III)
F.V.      SC       gl  CM       F       p-valor
Modelo    1270,50   1  1270,50  363,00  <0,0001
Error       21,00   6     3,50
Total     1291,50   7</pre>
        <p>a) Escribí la ecuación e interpretá la pendiente. b) ¿Es significativa la relación? c) Calculá e interpretá R² a partir de la tabla. d) Predecí el uso de CPU con 550 y con 1200 usuarios.</p>`,
      pasos: [
        R`<p>\(\widehat{CPU} = 12{,}50 + 5{,}50\cdot\text{Usuarios}\). Por cada 100 usuarios más, el uso medio de CPU sube <strong>5,5 puntos porcentuales</strong>.</p>`,
        R`<p>H0: β₁ = 0 · H1: β₁ ≠ 0 (bilateral). T = 5,50/0,29 = <strong>19,05</strong>, p &lt; 0,0001. F = 363 = T². Es significativa.</p>`,
        R`<p>R² = 1270,50/1291,50 = <strong>0,984</strong>: los usuarios explican el 98,4 % de la variabilidad del uso de CPU.</p>`,
        R`<p>550 usuarios = 5,5 (dentro de [1; 8]): ŷ = 12,5 + 5,5·5,5 = <strong>42,75 %</strong>.</p>`,
        R`<p>1200 usuarios = 12: ŷ = 78,5 %, pero 12 está <strong>fuera del rango</strong> (máx 8): es extrapolación, no es confiable.</p>`,
      ],
      grafico: { dist: 't', df1: 6, tail: 'two', alpha: 0.05, obs: 19.05 },
      conclusion: R`CPU = 12,5 + 5,5·Usuarios, muy significativa y con R² = 0,98. Con 550 usuarios se espera 42,8 % de CPU. La predicción para 1200 usuarios (78,5 %) es una extrapolación y hay que reportarla con esa advertencia.`,
    },
  ],
},
];
})();
