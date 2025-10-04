# Papiro de la Creación: La Biblia de Stats del Codeverso

Arquitecto, este es nuestro grimorio maestro. Consolida todas las leyes y la arquitectura para el motor de cálculo de estadísticas del Codeverso, asegurando un sistema coherente, robusto y predecible. Esta es nuestra única fuente de verdad sobre el poder.

---

## 1. Las Fuentes de Poder

Todo stat final se obtiene a partir de tres fuentes principales:

1.  **Base:** Stats propios del personaje (ej. STR: 5, CON: 10).
2.  **Equipo:** Stats que aportan armas, armaduras y accesorios (siempre planos).
3.  **Pasivas:** Modificadores de habilidades que pueden ser de dos tipos:
    *   **Flats:** Sumas planas (+50 STR).
    *   **Porcentajes:** Aumentos relativos (+20% STR).

### Arquitectura de Datos de Bonos (La Ley de la Separación)

**Principio:** Para evitar la ambigüedad y la corrupción de datos, los bonos planos y porcentuales deben vivir en mundos separados dentro de la estructura de una habilidad o efecto. Si se guardaran en la misma propiedad (ej. `STR: 0.2`), el sistema no podría saber si se trata de `+0.2` de Fuerza o de `+20%`.

**Implementación (Plano Canónico):**
La estructura de datos de una pasiva (o cualquier efecto) debe tener propiedades distintas para cada tipo de bono.

```typescript
type Passive = {
  flats?: Partial<Stats>;                 // e.g. { STR: 50 }
  percents?: Partial<Record<string, number>>; // e.g. { STR: 0.2 } (para un 20%)
};
```

Así, una misma pasiva puede otorgar múltiples tipos de bonos sin ambigüedad:
```typescript
const PODER_HIBRIDO: Passive = { 
  flats: { STR: 50 }, 
  percents: { STR: 0.2, CON: 0.1 } 
}
```
El sistema interpreta esto claramente como: `+50 STR plano`, `+20% STR` y `+10% CON`.

---

## 2. El Orden Inmutable del Cálculo

El cálculo de cada stat sigue siempre esta secuencia:

1.  **Acumular Poder Fijo:** Se toma el valor **Base** del stat.
2.  Se suman todos los bonos planos (`flats`) del **Equipo**.
3.  Se suman todos los bonos planos (`flats`) de las **Pasivas**.
4.  **Aplicar Poder Porcentual:** Se aplica el multiplicador porcentual total a la suma anterior.
5.  **Redondeo Final:** Se redondea el valor final.

**Fórmula Maestra (Usando `percentTarget: 'all'`):**

`StatFinal = Math.floor( (Base + EquipoFlats + PasivasFlats) * (1 + PorcentajeTotal) )`

---

## 3. Las Leyes del Poder Porcentual

### 3.1. Apilamiento de Porcentajes (Stacking)

**Regla Principal (Aditivo):** Por defecto, todos los bonos porcentuales en el juego son **aditivos**. Se suman entre sí para crear un único multiplicador.
-   *Ejemplo:* Un bono de `+20% STR` y otro de `+15% STR` resultan en un bono total de `+35% STR`, es decir, un multiplicador de `1.35`.

**Excepción (Multiplicativo):** Ciertos buffs o efectos de habilidad especiales pueden ser declarados como **multiplicativos** para un impacto mayor. En este caso, sus multiplicadores se aplican en cadena.
-   *Ejemplo:* Un bono de `+20%` (multiplicador `1.20`) y uno de `+15%` (multiplicador `1.15`) resultan en un multiplicador final de `1.20 * 1.15 = 1.38`.

### 3.2. Objetivo del Porcentaje (Percent Target)

**Regla Universal:** La regla principal y recomendada es `all`. Los porcentajes siempre se aplican sobre la suma de **(Base + Equipo + Flats)**. No existen bonos porcentuales que se apliquen solo a la base o solo al equipo, a menos que se especifique en un diseño de mecánica único y documentado.

---

## 4. La Ley del Redondeo

**Regla Única:** Todos los stats finales, después de todos los cálculos, se redondean siempre **hacia abajo** al entero más cercano (`Math.floor`).
-   *Ejemplo:* Un resultado de `27.5` se convierte en `27`. `89.7` se convierte en `89`.
-   **Propósito:** Esto previene la acumulación de "poder fantasma" a través de decimales y mantiene los números del juego predecibles.

---

## 5. Ejemplo de Cálculo Canónico

**Datos:**
-   **Base:** STR = 5, CON = 10.
-   **Equipo:** STR = +10, CON = +5.
-   **Pasivas:**
    -   +50 STR (flat).
    -   +10 CON (flat).
    -   +20% STR (aditivo).
    -   +15% STR (aditivo).
    -   +10% CON (aditivo).

**Cálculo de STR:**
1.  **Suma de Planos:** `5 (base) + 10 (equipo) + 50 (pasiva) = 65`.
2.  **Suma de Porcentajes (Aditivo):** `20% + 15% = 35%` (multiplicador `1.35`).
3.  **Aplicación y Redondeo:** `Math.floor(65 * 1.35) = Math.floor(87.75) = 87`.

**Cálculo de CON:**
1.  **Suma de Planos:** `10 (base) + 5 (equipo) + 10 (pasiva) = 25`.
2.  **Suma de Porcentajes (Aditivo):** `10%` (multiplicador `1.10`).
3.  **Aplicación y Redondeo:** `Math.floor(25 * 1.10) = Math.floor(27.5) = 27`.

**Resultado Final:**
-   **Fuerza (STR):** 87
-   **Constitución (CON):** 27

---

## 6. Plano del Futuro Motor (Código de Referencia Universal)

Este es el código de referencia completo y flexible que has proporcionado. Servirá como el plano maestro para la reconstrucción de nuestro motor `recalculateStats`, permitiéndonos experimentar con todas las reglas definidas.

```typescript
type Stats = Record<string, number>;

type Passive = {
  flats?: Partial<Stats>;                 // e.g. { STR: 50 }
  percents?: Partial<Record<string, number>>; // e.g. { STR: 0.2 } (20%)
};

type Stacking = 'additive' | 'multiplicative';
type PercentTarget = 'all' | 'baseOnly' | 'basePlusEquip';
type Rounding = 'floor' | 'round' | 'ceil' | 'none';

interface CalcOptions {
  stacking?: Stacking;
  percentTarget?: PercentTarget;
  rounding?: Rounding;
}

function calculateStats(
  base: Stats,
  equipment: Stats,
  passives: Passive[],
  opts: CalcOptions = {}
): Stats {
  // Aplicar nuestras reglas por defecto
  const stacking: Stacking = opts.stacking ?? 'additive';
  const percentTarget: PercentTarget = opts.percentTarget ?? 'all';
  const rounding: Rounding = opts.rounding ?? 'floor';

  const result: Stats = {};
  const keys = new Set<string>();
  [base, equipment].forEach(obj => Object.keys(obj).forEach(k => keys.add(k)));
  for (const p of passives) {
    if (p.flats) Object.keys(p.flats).forEach(k => keys.add(k));
    if (p.percents) Object.keys(p.percents).forEach(k => keys.add(k));
  }

  for (const stat of keys) {
    const baseVal = base[stat] ?? 0;
    const equipVal = equipment[stat] ?? 0;
    let passiveFlat = 0;
    for (const p of passives) passiveFlat += p.flats?.[stat] ?? 0;

    let multiplier = 1;
    if (stacking === 'additive') {
      const sumPerc = passives.reduce((acc, p) => acc + (p.percents?.[stat] ?? 0), 0);
      multiplier = 1 + sumPerc;
    } else { // multiplicative
      multiplier = passives.reduce((acc, p) => acc * (1 + (p.percents?.[stat] ?? 0)), 1);
    }

    let finalValue = 0;
    if (percentTarget === 'all') {
      finalValue = (baseVal + equipVal + passiveFlat) * multiplier;
    } else if (percentTarget === 'baseOnly') {
      finalValue = (baseVal * multiplier) + equipVal + passiveFlat;
    } else { // basePlusEquip
      finalValue = ((baseVal + equipVal) * multiplier) + passiveFlat;
    }

    if (rounding === 'floor') finalValue = Math.floor(finalValue);
    else if (rounding === 'round') finalValue = Math.round(finalValue);
    else if (rounding === 'ceil') finalValue = Math.ceil(finalValue);

    result[stat] = finalValue;
  }

  return result;
}
```

---
*Este papiro está sellado, esperando la orden del Arquitecto para ser transformado en código viviente.*
