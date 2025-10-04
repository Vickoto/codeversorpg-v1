# Plano Maestro: El Motor de Poder Universal (Estadísticas Planas y Porcentuales)

Arquitecto, este es el grimorio que consolida la sabiduría que obtuviste en tu conversación con el artífice de ChatGPT. Define las leyes y la arquitectura para un sistema de cálculo de estadísticas que pueda manejar tanto bonificaciones fijas (planas) como porcentuales, sentando las bases para la próxima evolución de nuestro motor de poder.

---

## 1. El Principio Fundamental: La Separación de Poderes

Para evitar la ambigüedad y la corrupción, los bonos planos y los porcentuales deben vivir en mundos separados dentro de nuestros datos.

-   **Valores Planos (`flats`):** Representan aumentos fijos (+10 STR, +5 CON).
-   **Valores Porcentuales (`percents`):** Representan aumentos multiplicativos (+20% STR, +10% CON). Se guardan como decimales (ej. `0.20` para 20%).

La estructura de una habilidad pasiva o un objeto que otorga ambos tipos de bonos sería:

```typescript
// Ejemplo de una pasiva que da +50 STR plano y +20% STR porcentual
const PODER_HIBRIDO: Habilidad = {
    // ...
    stats: {
        fuerza: {
            flat: [50],     // Bono fijo
            percent: [20]   // Bono porcentual
        }
    }
}
```

## 2. La Secuencia de Cálculo (El Orden del Poder)

La recomendación estándar, y la que adoptaremos, es la siguiente:

1.  **Acumulación de Poder Fijo:** Se suman todas las fuentes de bonificaciones planas:
    `TotalPlano = StatBase + BonoEquipoPlano + BonoPasivasPlanas`

2.  **Acumulación de Poder Porcentual:** Se suman todos los modificadores porcentuales. La forma más simple y predecible es **aditiva**.
    `TotalPorcentaje = BonoPasiva1_Pct + BonoPasiva2_Pct`
    (Ej: 20% + 15% = 35% o `0.35`)

3.  **Aplicación Final:** Se aplica el multiplicador porcentual al total de los valores planos.
    `StatFinal = TotalPlano * (1 + TotalPorcentaje)`

**Ejemplo Numérico:**
-   STR Base: 5
-   Equipo: +10 STR
-   Pasiva 1 (Plana): +50 STR
-   Pasiva 2 (Porcentual): +20% STR
---
1.  **Total Plano:** `5 + 10 + 50 = 65`
2.  **Total Porcentaje:** `0.20` (un multiplicador de `1.20`)
3.  **Stat Final:** `65 * 1.20 = 78`

## 3. Plano del Futuro Motor (Ejemplo en TypeScript)

Este es el código de referencia proporcionado por el artífice de ChatGPT, que nos servirá como plano para la reconstrucción de nuestro `recalculateStats`.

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
  const stacking: Stacking = opts.stacking ?? 'additive';
  const percentTarget: PercentTarget = opts.percentTarget ?? 'all';
  const rounding: Rounding = opts.rounding ?? 'none';

  // reunir todas las keys de stats
  const keys = new Set<string>();
  [base, equipment].forEach(obj => Object.keys(obj).forEach(k => keys.add(k)));
  for (const p of passives) {
    if (p.flats) Object.keys(p.flats).forEach(k => keys.add(k));
    if (p.percents) Object.keys(p.percents).forEach(k => keys.add(k));
  }

  const result: Stats = {};

  for (const stat of keys) {
    const baseVal = base[stat] ?? 0;
    const equipVal = equipment[stat] ?? 0;
    // sumar flats de todas las pasivas
    let passiveFlat = 0;
    for (const p of passives) passiveFlat += p.flats?.[stat] ?? 0;

    // calcular multiplicador de porcentaje
    let multiplier = 1;
    if (stacking === 'additive') {
      const sumPerc = passives.reduce((acc, p) => acc + (p.percents?.[stat] ?? 0), 0);
      multiplier = 1 + sumPerc;
    } else { // multiplicative
      multiplier = passives.reduce((acc, p) => acc * (1 + (p.percents?.[stat] ?? 0)), 1);
    }

    // aplicar segun target
    let finalValue = 0;
    if (percentTarget === 'all') {
      // % aplica a (base + equip + passiveFlat)
      finalValue = (baseVal + equipVal + passiveFlat) * multiplier;
    } else if (percentTarget === 'baseOnly') {
      // % aplica solo a base
      finalValue = (baseVal * multiplier) + equipVal + passiveFlat;
    } else { // basePlusEquip
      finalValue = ((baseVal + equipVal) * multiplier) + passiveFlat;
    }

    // redondeo opcional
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
