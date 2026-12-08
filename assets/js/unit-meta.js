/* =========================================================================
   IDENTIDAD DE CADA UNIDAD
   Color propio, pictograma, la pregunta que responde y sus herramientas clave.
   ========================================================================= */
(function () {
  const g = (inner) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const dot = (x, y, r = 2.2, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none" opacity="${o}"/>`;
  window.UNIT_META = {
    u01: { color: '#C4553A', corto: 'Muestreo y variables', pregunta: '¿De dónde salen los datos y de qué tipo son?', claves: ['Población y muestra', 'Muestreos', 'Tipos de variable', 'Frecuencias'],
      glyph: g(`<circle cx="24" cy="24" r="18"/>${[[15, 17], [24, 12], [33, 18], [14, 29], [22, 24], [31, 30], [24, 35], [36, 25]].map(([x, y], i) => dot(x, y, i % 3 === 0 ? 3.4 : 2, i % 3 === 0 ? 1 : .45)).join('')}`) },
    u02: { color: '#D99A2B', corto: 'Descriptiva', pregunta: '¿Cómo resumo y describo un conjunto de datos?', claves: ['Media y mediana', 'Desvío y RI', 'Asimetría', 'Boxplot'],
      glyph: g(`<path d="M5 24h9M34 24h9M5 18v12M43 18v12"/><rect x="14" y="14" width="20" height="20" rx="2"/><path d="M21 14v20"/>${dot(40, 12, 2.4)}`) },
    u03: { color: '#7E5A3C', corto: 'Conjuntas', pregunta: '¿Cómo se reparten dos variables al mismo tiempo?', claves: ['Marginal', 'Condicional', 'Independencia', 'Límites de integración'],
      glyph: g(`<path d="M9 40V7M9 40h32"/><path d="M9 12L36 40H9Z" fill="currentColor" fill-opacity=".28"/><path d="M20 40V23" stroke-dasharray="3 3"/>`) },
    u04: { color: '#9B2C3A', corto: 'Bayesiana', pregunta: '¿Cómo estimo un parámetro sumando lo que sé y lo que veo?', claves: ['A priori', 'Verosimilitud', 'Beta y Gamma', 'Credibilidad'],
      glyph: g(`<path d="M5 33h38" stroke-dasharray="3 3" opacity=".6"/><path d="M5 40C14 40 15 10 21 10S29 40 43 40"/>`) },
    u05: { color: '#6E7D35', corto: 'Ensayo de hipótesis', pregunta: '¿Cómo decido si los datos contradicen una afirmación?', claves: ['H0 y H1', 'Errores α y β', 'Zona de rechazo', 'p-valor'],
      glyph: g(`<path d="M4 38C14 38 16 10 24 10S34 38 44 38"/><path d="M35 30C38 35 41 38 44 38H35Z" fill="currentColor" stroke="none"/><path d="M35 41V27"/>`) },
    u06: { color: '#B8612A', corto: 'Dos medias', pregunta: '¿Dos grupos tienen la misma media?', claves: ['Casos 1 a 4', 'Apareadas', 'Varianza amalgamada', 'Z y t'],
      glyph: g(`<path d="M2 38C10 38 12 13 18 13S26 38 34 38"/><path d="M14 38C22 38 24 13 30 13S38 38 46 38" opacity=".55"/><path d="M18 9v4M30 9v4"/>`) },
    u07: { color: '#3E7A6E', corto: 'Proporciones y F', pregunta: '¿Difieren los porcentajes o la variabilidad de dos grupos?', claves: ['Z de proporciones', 'Prueba F', 'Li y Ls', 'Elegir caso'],
      glyph: g(`<circle cx="24" cy="24" r="17"/><path d="M24 24V7A17 17 0 0 1 40.2 29.2Z" fill="currentColor" fill-opacity=".35"/>`) },
    u08: { color: '#7B4B79', corto: 'χ² independencia', pregunta: '¿Dos variables categóricas están relacionadas?', claves: ['Tabla de contingencia', 'Esperadas', 'D²', '(r−1)(c−1) gl'],
      glyph: g(`<rect x="7" y="7" width="34" height="34" rx="3"/><path d="M7 18.3h34M7 29.6h34M18.3 7v34M29.6 7v34"/><rect x="29.6" y="18.3" width="11.4" height="11.3" fill="currentColor" stroke="none" opacity=".5"/>`) },
    u09: { color: '#C25B76', corto: 'Bondad de ajuste', pregunta: '¿Los datos siguen una distribución conocida?', claves: ['Normal y Poisson', 'f esp = n·p', 'Colapsar clases', 'K − 1 − m gl'],
      glyph: g(`<path d="M7 40V30h7v10M14 40V20h7v20M21 40V14h7v26M28 40V22h7v18M35 40V32h6v8" fill="currentColor" fill-opacity=".22"/><path d="M4 38C12 37 16 11 24.5 11S36 36 44 38"/>`) },
    u10: { color: '#56688F', corto: 'ANOVA', pregunta: '¿Tres o más grupos tienen la misma media?', claves: ['SCE y SCD', 'Tabla del ANOVA', 'F', 'Tukey y letras'],
      glyph: g(`${[[10, 30], [12, 34], [8, 36], [24, 18], [22, 22], [26, 14], [38, 26], [36, 30], [40, 22]].map(([x, y]) => dot(x, y, 2)).join('')}<path d="M5 33h10M19 18h10M33 26h10" stroke-width="3"/>`) },
    u11: { color: '#7F9A6B', corto: 'Correlación', pregunta: '¿Qué tan fuerte es la relación lineal entre dos variables?', claves: ['Diagrama de dispersión', 'r de Pearson', 'Matriz de InfoStat'],
      glyph: g(`<path d="M7 41V7M7 41h34" opacity=".55"/>${[[13, 35], [16, 31], [19, 33], [22, 26], [25, 27], [28, 21], [31, 22], [34, 16], [37, 13]].map(([x, y]) => dot(x, y, 2.3)).join('')}`) },
    u12: { color: '#4E4A7A', corto: 'Regresión simple', pregunta: '¿Cómo predigo Y a partir de una X?', claves: ['b₀ y b₁', 'R²', 'Prueba t', 'Rango para predecir'],
      glyph: g(`<path d="M7 41V7M7 41h34" opacity=".55"/><path d="M9 36L42 12"/>${[[13, 30], [18, 32], [21, 25], [27, 26], [30, 19], [36, 19], [38, 13]].map(([x, y]) => dot(x, y, 2.1)).join('')}`) },
    u13: { color: '#A8742A', corto: 'Regresión múltiple', pregunta: '¿Cómo predigo con varias X y elijo el mejor modelo?', claves: ['Coeficientes a igual resto', 'R² ajustado', 'VIF', 'Dummies'],
      glyph: g(`<path d="M5 32L22 24L43 30L26 39Z" fill="currentColor" fill-opacity=".25"/><path d="M24 31V7" opacity=".55"/>${[[16, 20], [30, 17], [36, 23], [12, 26]].map(([x, y]) => dot(x, y, 2.3)).join('')}<path d="M16 20v8M30 17v9M36 23v6" stroke-dasharray="2 2" opacity=".6"/>`) },
  };
})();
