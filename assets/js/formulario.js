/* =========================================================================
   FORMULARIO (hoja de fórmulas estilo cuaderno)
   Se usa en la página Fórmulas y en formulario.html (de donde sale el PDF).
   Fórmulas en LaTeX entre \( \) o \[ \].
   ========================================================================= */
(function () {
  const R = String.raw;
  const sec = (n, t) => `<h2 class="fh">${n}. ${t}</h2>`;
  const sub = (t) => `<h3 class="fs">${t}</h3>`;
  const box = (...lines) => `<div class="fbox">${lines.map(l => `<div class="fl">${l}</div>`).join('')}</div>`;
  const two = (a, la, b, lb) => `<div class="fbox two"><div><div class="ft">${a}</div>${la.map(l => `<div class="fl">${l}</div>`).join('')}</div><div><div class="ft">${b}</div>${lb.map(l => `<div class="fl">${l}</div>`).join('')}</div></div>`;
  const apunte = (...lines) => `<div class="apunte"><div class="at">Apunte a mano</div>${lines.map(l => `<div class="fl">${l}</div>`).join('')}</div>`;
  const ol = (...items) => `<ol class="fol">${items.map(i => `<li>${i}</li>`).join('')}</ol>`;
  const nota = (t) => `<p class="fnota">${t}</p>`;

  function tablas() {
    const S = window.Stats, f = (x) => x.toFixed(3).replace('.', ',');
    const tp = [0.9, 0.95, 0.975, 0.99, 0.995];
    const tg = [...Array(30).keys()].map(i => i + 1).concat([40, 60, 120]);
    const t = `<table class="ftab"><tr><th>gl</th>${tp.map(p => `<th>${String(p).replace('.', ',')}</th>`).join('')}</tr>${tg.map(g => `<tr><td>${g}</td>${tp.map(p => `<td>${f(S.ppf('t', p, g))}</td>`).join('')}</tr>`).join('')}<tr><td>∞ (z)</td>${tp.map(p => `<td>${f(S.ppf('z', p))}</td>`).join('')}</tr></table>`;
    const cp = [0.025, 0.05, 0.95, 0.975, 0.99];
    const c = `<table class="ftab"><tr><th>gl</th>${cp.map(p => `<th>${String(p).replace('.', ',')}</th>`).join('')}</tr>${[...Array(20).keys()].map(i => i + 1).map(g => `<tr><td>${g}</td>${cp.map(p => `<td>${f(S.ppf('chi2', p, g))}</td>`).join('')}</tr>`).join('')}</table>`;
    const fd2 = [5, 10, 15, 20, 21, 24, 28, 30, 40, 60];
    const fd1 = [1, 2, 3, 4, 5, 6];
    const F = `<table class="ftab"><tr><th>gl₂ \\ gl₁</th>${fd1.map(a => `<th>${a}</th>`).join('')}</tr>${fd2.map(b => `<tr><td>${b}</td>${fd1.map(a => `<td>${f(S.ppf('F', 0.95, a, b))}</td>`).join('')}</tr>`).join('')}</table>`;
    return { t, c, F };
  }

  function build() {
    const T = tablas();
    return R`
<header class="ftitle">
  <h1>Estadística Aplicada</h1>
  <div class="fsub">Formulario general -- DIIT-UNLaM</div>
  <div class="ftag">Hoja de fórmulas de los dos parciales, con las anotaciones de cursada integradas.</div>
</header>

${sec(1, 'Estadística descriptiva')}
<p>La <b>población</b> es el conjunto total de unidades de análisis; la <b>muestra</b>, un subconjunto representativo. Las variables pueden ser <b>cualitativas</b> (nominales u ordinales) o <b>cuantitativas</b> (discretas si se cuentan, continuas si se miden).</p>
${two('Frecuencias:', [R`\(f_i = \dfrac{n_i}{n} \qquad N_i = \sum_{j \le i} n_j \qquad F_i = \dfrac{N_i}{n}\)`, R`Clases: \(k \approx \sqrt{n}\) o \(k \approx 1 + 3{,}322\,\log_{10} n\)`, R`Densidad (anchos distintos) \(= f_i / \text{ancho}\)`],
  'Muestreo estratificado proporcional:', [R`\(n_h = n \cdot \dfrac{N_h}{N}\)`, R`Sistemático: \(k = N/n\), arranque al azar en \(1..k\)`])}
${sub('1.1 Medidas resumen')}
${two('Posición:', [R`\(\bar x = \dfrac{1}{n}\sum x_i\)`, R`Mediana \(\tilde x\): posición \(0{,}5\,(n+1)\)`, R`Percentil \(p\): posición \(p\,(n+1)\)`, R`Media \(\alpha\)-podada: saco \(\lfloor n\alpha \rfloor\) datos de cada punta`],
  'Dispersión:', [R`\(S^2 = \dfrac{\sum (x_i-\bar x)^2}{n-1} = \dfrac{\sum x_i^2 - n\bar x^2}{n-1}\)`, R`\(S = \sqrt{S^2} \qquad CV = \dfrac{S}{\bar x}\cdot 100\%\)`, R`\(RI = Q_3 - Q_1 \qquad MAD = \text{med}\,|x_i - \tilde x|\)`])}
${box(R`Asimetría: \(CA = \dfrac{\sum (x_i-\bar x)^3}{n\,S^3}\) \(\quad\) \(\bar x &gt; \tilde x \Rightarrow\) asimétrica a derecha (\(CA&gt;0\)); \(\bar x &lt; \tilde x \Rightarrow\) a izquierda (\(CA&lt;0\)).`,
  R`Boxplot: límites de atípicos \(L_I = Q_1 - 1{,}5\,RI\) y \(L_S = Q_3 + 1{,}5\,RI\). El bigote llega hasta el último <i>dato</i> dentro de los límites.`)}
${apunte(R`Si la medida no se ve afectada por los atípicos es porque necesita los datos ordenados (mediana, cuartiles, RI, MAD).`, R`No existe la “casi simetría”: si \(\bar x \ne \tilde x\) se habla de asimetría.`, R`En InfoStat un atípico muy grande aparece en el boxplot como un círculo.`)}

${sec(2, 'Distribuciones conjuntas')}
<p>Para \((X,Y)\) continuas con densidad conjunta \(f(x,y) \ge 0\) y \(\iint f(x,y)\,dx\,dy = 1\):</p>
${two('Marginales:', [R`\(f_X(x) = \displaystyle\int f(x,y)\,dy\)`, R`\(f_Y(y) = \displaystyle\int f(x,y)\,dx\)`],
  'Condicionales:', [R`\(f(y \mid x) = \dfrac{f(x,y)}{f_X(x)}\)`, R`\(f(x \mid y) = \dfrac{f(x,y)}{f_Y(y)}\)`])}
${box(R`Independencia: \(X, Y\) independientes \(\iff f(x,y) = f_X(x)\,f_Y(y)\) para todo \((x,y)\).`, R`\(P(a &lt; Y \le b \mid X = x_0) = \displaystyle\int_a^b f(y \mid x_0)\,dy\)`)}
${apunte(R`Dibujar siempre el recinto: los límites de \(y\) salen de fijar un \(x\). Si el recinto no es un rectángulo, no son independientes.`)}

${sec(3, 'Estimación bayesiana')}
<p>El parámetro \(\theta\) es una variable aleatoria. Se parte de una a priori \(f(\theta)\) y se actualiza con la verosimilitud de los datos:</p>
${box(R`\[ f(\theta \mid \text{datos}) = \frac{L(\text{datos} \mid \theta)\,f(\theta)}{\int L(\text{datos} \mid \theta)\,f(\theta)\,d\theta} \qquad \text{Sin información: } \theta \sim \text{Uniforme} \]`)}
${two(R`Binomial \(+\) Uniforme(0,1):`, [R`\(f(p \mid r) = C\,p^{r}(1-p)^{n-r} \sim \text{Beta}(\alpha = r+1,\ \beta = n-r+1)\)`, R`\(C = \dfrac{(n+1)!}{r!\,(n-r)!}\)`, R`\(E(p) = \dfrac{\alpha}{\alpha+\beta} \quad Mo(p) = \dfrac{\alpha-1}{\alpha+\beta-2} = \dfrac{r}{n}\)`, R`\(V(p) = \dfrac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}\)`],
  R`Exponencial \(+\) Uniforme(0,\(\infty\)):`, [R`\(f(\lambda \mid x) = C\,\lambda^{n} e^{-\lambda\sum x_i} \sim \text{Gamma}(n+1,\ \textstyle\sum x_i)\)`, R`\(E(\lambda) = \dfrac{n+1}{\sum x_i} \quad Mo(\lambda) = \dfrac{n}{\sum x_i}\)`, R`\(V(\lambda) = \dfrac{n+1}{(\sum x_i)^2}\)`])}
${box(R`Intervalo de credibilidad \(1-\alpha\): percentiles \(\alpha/2\) y \(1-\alpha/2\) de la a posteriori. \(\quad\) Predictiva: \(P(R=r \mid \text{datos}) = \int P(R=r \mid p)\,f(p \mid \text{datos})\,dp\)`)}
${apunte(R`Se DEBE definir la variable aleatoria y su distribución: “\(R\): cantidad de defectuosas en \(n\); \(R \sim Bin(n,p)\)”.`, R`El combinatorio de la verosimilitud es constante: se cancela entre numerador y denominador.`)}

${sec(4, 'Ensayo de hipótesis')}
<p>\(H_0\) lleva siempre el igual (\(=, \ge, \le\)); \(H_1\) es lo que se quiere probar (\(\ne, &lt;, &gt;\)) y define la cola. Si no se aclara, \(\alpha = 0{,}05\).</p>
${two('Errores:', [R`\(\alpha = P(\text{rechazar } H_0 \mid H_0 \text{ verdadera})\)`, R`\(\beta = P(\text{no rechazar } H_0 \mid H_0 \text{ falsa})\)`, R`Potencia \(= 1-\beta\)`],
  'p-valor según \\(H_1\\):', [R`\(\ne\): \(\ p = 2\,P(Z \ge |z_{obs}|)\)`, R`\(&lt;\): \(\ p = P(Z \le z_{obs})\)`, R`\(&gt;\): \(\ p = P(Z \ge z_{obs})\)`, R`Se rechaza \(H_0\) si \(p &lt; \alpha\)`])}
${box(R`Una media, \(\sigma\) conocido: \(Z = \dfrac{\bar X - \mu_0}{\sigma/\sqrt n} \sim N(0,1)\) \(\qquad\) \(\sigma\) desconocido, normal: \(T = \dfrac{\bar X - \mu_0}{S/\sqrt n} \sim t_{n-1}\)`, R`Críticos de \(Z\): \(z_{0,95} = 1{,}645 \quad z_{0,975} = 1{,}96 \quad z_{0,99} = 2{,}326 \quad z_{0,995} = 2{,}576\)`)}
${ol('Definir variables, datos y supuestos.', R`Plantear \(H_0\) y \(H_1\) en palabras y en símbolos.`, 'Elegir el estadístico de prueba y su distribución.', 'Graficar, sombrear α y marcar zonas de rechazo y no rechazo.', 'Calcular el estadístico observado.', 'p-valor y conclusión en el contexto del problema.')}
${apunte(R`Nunca “se acepta \(H_0\)”: se concluye “hay / no hay evidencia suficiente para rechazar \(H_0\)”.`)}

${sec(5, 'Comparación de dos medias')}
<div class="fbox"><table class="fcases"><tr><th>Caso</th><th>Normales</th><th>Independientes</th><th>\(\sigma^2\) conocidas</th><th>Estadístico</th></tr>
<tr><td>1</td><td>Sí</td><td>Sí</td><td>Sí</td><td>\(Z\)</td></tr><tr><td>2</td><td>Sí</td><td>Sí</td><td>No (iguales)</td><td>\(t_{n+m-2}\)</td></tr>
<tr><td>3</td><td>Sí</td><td>No (apareadas)</td><td>No</td><td>\(t_{n-1}\) sobre \(D\)</td></tr><tr><td>4</td><td>No / no se sabe</td><td>Sí</td><td>No</td><td>\(Z\) por TCL</td></tr></table></div>
${two('Caso 1:', [R`\(Z = \dfrac{\bar X - \bar Y - \delta_0}{\sqrt{\sigma_x^2/n + \sigma_y^2/m}} \sim N(0,1)\)`], 'Caso 4 (muestras grandes):', [R`\(Z = \dfrac{\bar X - \bar Y - \delta_0}{\sqrt{S_x^2/n + S_y^2/m}} \approx N(0,1)\)`])}
${two('Caso 2:', [R`\(T = \dfrac{\bar X - \bar Y - \delta_0}{\tilde S\sqrt{1/n + 1/m}} \sim t_{n+m-2}\)`, R`\(\tilde S^2 = \dfrac{(n-1)S_x^2 + (m-1)S_y^2}{n+m-2}\)`], 'Caso 3 (apareadas):', [R`\(D_i = X_i - Y_i\)`, R`\(T = \dfrac{\bar D - \delta_0}{S_D/\sqrt n} \sim t_{n-1}\)`])}
${apunte(R`Orden de preguntas: ¿apareadas? → caso 3. ¿\(\sigma^2\) conocidas? → caso 1. ¿Normales? → prueba F: iguales → caso 2; distintas y grandes → caso 4.`)}

${sec(6, 'Proporciones y varianzas')}
${two('Diferencia de proporciones:', [R`\(\hat p_x = x/n \qquad \hat p_y = y/m\)`, R`\(Z = \dfrac{\hat p_x - \hat p_y - \delta_0}{\sqrt{\dfrac{\hat p_x(1-\hat p_x)}{n} + \dfrac{\hat p_y(1-\hat p_y)}{m}}} \approx N(0,1)\)`],
  'Prueba F (normales, independientes):', [R`\(F = \dfrac{S_x^2}{S_y^2} \sim F_{n-1,\,m-1}\)`, R`\(P(F &lt; L_i) = P(F &gt; L_s) = \alpha/2\)`, R`\(L_i = F_{n-1,m-1;\,\alpha/2} = \dfrac{1}{F_{m-1,n-1;\,1-\alpha/2}}\)`])}
${apunte(R`La F no es simétrica: \(L_i\) y \(L_s\) se buscan por separado. Si no se rechaza \(H_0\): caso 2; si se rechaza: caso 4.`)}

${sec(7, 'Prueba χ² de independencia')}
<p>Dos variables categóricas en una tabla de \(r\) filas y \(c\) columnas. \(H_0\): \(X\) e \(Y\) son independientes.</p>
${box(R`\[ f_{esp\,ij} = \frac{(\text{total fila } i)(\text{total columna } j)}{n} \qquad D^2 = \sum_{i}\sum_{j}\frac{(f_{obs\,ij}-f_{esp\,ij})^2}{f_{esp\,ij}} \approx \chi^2_{(r-1)(c-1)} \]`, R`Validez: al menos el 80 % de las celdas con \(f_{esp} \ge 5\). \(\quad\) Ensayo unilateral derecho: \(p = P(\chi^2 \ge D^2_{obs})\).`)}

${sec(8, 'Prueba χ² de bondad de ajuste')}
${box(R`\(H_0: X \sim\) distribución dada (con sus parámetros). \(\quad p_i = P(X \in \text{clase } i)\), \(\ f_{esp\,i} = n\,p_i\)`, R`\[ D^2 = \sum_{i=1}^{K}\frac{(f_{obs\,i}-f_{esp\,i})^2}{f_{esp\,i}} \approx \chi^2_{K-1-m} \qquad K: \text{clases finales},\ m: \text{parámetros estimados} \]`)}
${two('Normal:', [R`\(p_i = P\!\left(\dfrac{L_i-\mu}{\sigma} &lt; Z \le \dfrac{L_s-\mu}{\sigma}\right)\)`, R`Extremos: \((-\infty; L]\) y \((L; +\infty)\)`], 'Poisson y Binomial:', [R`\(P(K=k) = \dfrac{\lambda^k e^{-\lambda}}{k!}\), última clase “\(\ge k\)”`, R`\(P(R=r) = \binom{n}{r}p^r(1-p)^{n-r}\)`])}
${apunte(R`Cada clase debe tener \(f_{esp} \ge 5\): si no, se colapsa con la contigua. Si dan la varianza, \(\sigma = \sqrt{\sigma^2}\).`)}

${sec(9, 'Análisis de la varianza (ANOVA)')}
<p>\(k\) grupos, \(n_T\) observaciones. \(H_0: \mu_1 = \dots = \mu_k\); \(H_1\): al menos un par distinto. Supuestos: normalidad, independencia y homocedasticidad.</p>
${box(R`\[ SCE = \sum_{i=1}^{k} n_i(\bar X_i - \bar{\bar X})^2 \qquad SCD = \sum_{i=1}^{k}(n_i-1)S_i^2 \qquad SCT = SCE + SCD \]`)}
<div class="fbox"><table class="fcases"><tr><th>Fuente</th><th>SC</th><th>gl</th><th>CM</th><th>F</th></tr>
<tr><td>Entre (Modelo)</td><td>\(SCE\)</td><td>\(k-1\)</td><td>\(CME = SCE/(k-1)\)</td><td>\(CME/CMD\)</td></tr>
<tr><td>Dentro (Error)</td><td>\(SCD\)</td><td>\(n_T-k\)</td><td>\(CMD = SCD/(n_T-k)\)</td><td></td></tr>
<tr><td>Total</td><td>\(SCT\)</td><td>\(n_T-1\)</td><td></td><td></td></tr></table></div>
${box(R`\(F \sim F_{k-1,\,n_T-k}\), cola derecha. \(\quad R^2 = SCE/SCT\). \(\quad\) Tukey: \(DMS = q_{\alpha;k;n_T-k}\sqrt{CMD/n}\); difieren si \(|\bar X_i - \bar X_j| &gt; DMS\).`)}
${apunte(R`Tukey sólo si el ANOVA rechaza \(H_0\). En InfoStat: grupos que comparten letra NO difieren; “Error” es el \(CMD\).`)}

${sec(10, 'Correlación y regresión lineal')}
${box(R`\(S_{xy} = \sum x_iy_i - \dfrac{\sum x_i \sum y_i}{n} \qquad S_{xx} = \sum x_i^2 - \dfrac{(\sum x_i)^2}{n} \qquad S_{yy} = \sum y_i^2 - \dfrac{(\sum y_i)^2}{n}\)`, R`\(r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}} \in [-1, 1] \qquad T = \dfrac{r\sqrt{n-2}}{\sqrt{1-r^2}} \sim t_{n-2}\ (H_0: \rho = 0)\)`)}
${sub('10.1 Regresión simple')}
${two('Recta de mínimos cuadrados:', [R`\(\hat y = b_0 + b_1 x\)`, R`\(b_1 = \dfrac{S_{xy}}{S_{xx}} \qquad b_0 = \bar y - b_1\bar x\)`, R`\(R^2 = \dfrac{SC_{Mod}}{SCT} = r^2\)`],
  'Pruebas:', [R`\(CME = \dfrac{SC_{Err}}{n-2} \quad EE(b_1) = \sqrt{\dfrac{CME}{S_{xx}}}\)`, R`\(T = \dfrac{b_1}{EE(b_1)} \sim t_{n-2}\) (bilateral)`, R`\(F = \dfrac{CM_{Mod}}{CME} = T^2\)`])}
${sub('10.2 Regresión múltiple')}
${box(R`\(\hat y = b_0 + b_1x_1 + \dots + b_kx_k\) \(\quad\) \(b_j\): cambio medio de \(Y\) por unidad de \(x_j\), a igual resto.`, R`\(R^2_{aj} = 1 - \dfrac{SC_{Err}/(n-k-1)}{SCT/(n-1)} \qquad F = \dfrac{SC_{Mod}/k}{SC_{Err}/(n-k-1)} \sim F_{k,\,n-k-1}\)`, R`VIF \(&gt; 10\): multicolinealidad. Dummy: diferencia media contra la categoría de referencia.`)}
${apunte(R`Elegir modelo: significativo, todos los \(\beta\) significativos, mayor \(R^2_{aj}\), menor ECMP / AIC / BIC.`, R`Predecir sólo dentro del rango de cada \(X\) (mirar Mín y Máx en Medidas resumen): fuera es extrapolación.`)}

<div class="fbreak"></div>
${sec(11, 'Tablas de valores críticos')}
<p>Percentiles: el valor \(c\) tal que \(P(X \le c) = p\). Calculados con la misma rutina que la calculadora de la web.</p>
<div class="ftabs">
  <div><h3 class="fs">t de Student</h3>${T.t}</div>
  <div><h3 class="fs">χ²</h3>${T.c}<h3 class="fs">F con p = 0,95</h3>${T.F}${nota(R`Para la cola izquierda: \(F_{a,b;\,0,05} = 1/F_{b,a;\,0,95}\).`)}</div>
</div>
`;
  }
  window.Formulario = { build };
})();
