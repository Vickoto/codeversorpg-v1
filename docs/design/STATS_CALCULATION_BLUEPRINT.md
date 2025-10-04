# Papiro Maestro: La Biblia de Stats y el Motor de Cálculo Universal

Arquitecto, este es el grimorio que consolida nuestra sabiduría colectiva sobre la naturaleza del poder en el Codeverso. Contiene los principios, las fórmulas y los planos para el motor de estadísticas universal, un sistema diseñado para ser robusto, flexible y transparente.

---

## 1. Biblia de Stats – Sistema de Cálculo

### 1.1. Fuentes de stats

Todo stat final se obtiene a partir de tres fuentes principales:

1.  **Base** → stats propios del personaje (ej. STR: 5, CON: 10).
2.  **Equipo** → stats que aportan armas, armaduras y accesorios.
3.  **Pasivas** → modificadores que pueden ser:
    *   **Flats** → sumas planas (+50 STR).
    *   **Porcentajes** → aumentos relativos (+20% STR).

### 1.2. Orden de cálculo

El cálculo de cada stat sigue siempre este orden:

1.  Tomar el valor **base** del stat.
2.  Sumar los stats del **equipo**.
3.  Sumar todas las pasivas de tipo **flat**.
4.  Aplicar el multiplicador **porcentual** (definido en 1.3).
5.  **Redondear** (definido en 1.4).

**Fórmula estándar:** `StatFinal = (Base + Equipo + Flats) * (1 + %Total)`

### 1.3. Reglas de porcentajes

#### 1.3.1. Arquitectura de Datos: La Ley de la Separación

Para evitar la ambigüedad, los bonos `flats` y `percents` siempre se definen en propiedades separadas.

```typescript
type Passive = {
  flats?: Partial<Stats>;                 // e.g. { STR: 50 }
  percents?: Partial<Record<string, number>>; // e.g. { STR: 0.2 } (20%)
};
```
Una misma pasiva puede dar:
`{ flats: { STR: 50 }, percents: { STR: 0.2, CON: 0.1 } }`
El sistema lo interpreta como: +50 STR plano, +20% STR, y +10% CON.

#### 1.3.2. Stacking de % (regla global)

*   **Modo principal del juego: Aditivo.**
    *   Ejemplo: +20% y +15% STR = +35% STR → multiplicador `1.35`.
*   **Excepción: Multiplicativo.** Si un buff/efecto especial debe ser más fuerte, se puede declarar como Multiplicativo.
    *   Ejemplo: +20% y +15% STR → multiplicador `1.20 * 1.15` = `1.38`.

#### 1.3.3. Objetivo del %

Los porcentajes se aplican sobre `(base + equipo + flats)`. No existen % que se apliquen solo a base o solo a equipo, salvo que se especifique en un diseño especial.

### 1.4. Redondeo

Todos los stats finales se redondean con **`Math.floor`** (se truncan los decimales hacia abajo).
Ejemplo: `27.5` → `27`.

---

## 2. El Motor Universal (Código TypeScript)

Este motor es la implementación de todas las reglas anteriores.

### 2.1. Versión Flexible (con Opciones)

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
  const rounding: Rounding = opts.rounding ?? 'floor';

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

### 2.2. Versión de Depuración (con `console.log`)

```typescript
function calculateStatsWithLogs(
  base: Stats,
  equipment: Stats,
  passives: Passive[],
  mode: Stacking = "additive"
): Stats {
  const keys = new Set<string>();
  [base, equipment].forEach(obj => Object.keys(obj).forEach(k => keys.add(k)));
  for (const p of passives) {
    if (p.flats) Object.keys(p.flats).forEach(k => keys.add(k));
    if (p.percents) Object.keys(p.percents).forEach(k => keys.add(k));
  }

  const result: Stats = {};

  for (const stat of keys) {
    console.log(`\n===== Calculando ${stat} (${mode}) =====`);
    const baseVal = base[stat] ?? 0;
    const equipVal = equipment[stat] ?? 0;

    console.log(`Base: ${baseVal}`);
    console.log(`Equipo: ${equipVal}`);

    let passiveFlat = 0;
    for (const p of passives) {
      const f = p.flats?.[stat] ?? 0;
      if (f !== 0) console.log(`Pasiva Flat: +${f}`);
      passiveFlat += f;
    }

    const totalFlat = baseVal + equipVal + passiveFlat;
    console.log(`Total antes de %: ${totalFlat}`);

    let multiplier = 1;
    if (mode === "additive") {
      const percentSum = passives.reduce((acc, p) => acc + (p.percents?.[stat] ?? 0), 0);
      console.log(`% total aplicado (suma): ${percentSum * 100}%`);
      multiplier = 1 + percentSum;
    } else {
      multiplier = passives.reduce((acc, p) => acc * (1 + (p.percents?.[stat] ?? 0)), 1);
      console.log(`Multiplicador compuesto: ${multiplier.toFixed(3)}`);
    }

    const finalValue = totalFlat * multiplier;
    console.log(`Valor Final ${stat}: ${finalValue}`);

    result[stat] = finalValue;
  }

  return result;
}
```

---

## 3. Diagrama de Flujo Visual (Mermaid)

```mermaid
flowchart TD
    A[Base Stats] --> B[+ Equipo Stats]
    B --> C[+ Pasivas (Flats)]
    C --> D[Aplicar % Aditivos]
    D --> E[Redondeo (floor)]
    E --> F[Stat Final]
```
