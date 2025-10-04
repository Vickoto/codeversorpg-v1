# Papiro Maestro: La Biblia de Stats y el Motor de Cálculo Universal

Arquitecto, este es el grimorio que consolida nuestra sabiduría colectiva sobre la naturaleza del poder en el Codeverso. Contiene los principios, las fórmulas y los planos para el motor de estadísticas universal, un sistema diseñado para ser robusto, flexible y transparente.

---

## 1. El Principio Fundamental: Separación de Poderes (Flats vs. Percents)

**La Ley:** Para evitar la ambigüedad y la corrupción, el sistema no debe adivinar el tipo de un bono. Por lo tanto, los bonos de estadísticas se dividen en dos categorías distintas:

-   **`flats` (Planos):** Bonificaciones numéricas fijas (ej. `+50 STR`).
-   **`percents` (Porcentuales):** Modificadores relativos (ej. `+20% STR`).

### ¿Por qué separar?

Si metes todo en un solo objeto (ej. `STR: 0.2` para un +20%), el sistema no sabrá si es un bono plano de `+0.2` o un bono porcentual de `+20%`. La ambigüedad es la madre de la corrupción.

### Arquitectura de Datos (Plano de Tipo `Passive`):

Para hacer cumplir esta ley, cualquier habilidad o efecto que modifique estadísticas debe seguir esta estructura:

```typescript
type Stats = Record<string, number>;

type Passive = {
  flats?: Partial<Stats>;                 // e.g. { STR: 50 }
  percents?: Partial<Record<string, number>>; // e.g. { STR: 0.2 } (20%)
};
```

Una única habilidad pasiva puede otorgar ambos tipos de bonos, como se muestra a continuación:

```typescript
{ 
  flats: { STR: 50 }, 
  percents: { STR: 0.2, CON: 0.1 } 
}
```

El sistema interpretará esto sin ambigüedad como:
-   `+50` de Fuerza plana.
-   `+20%` de Fuerza porcentual.
-   `+10%` de Constitución porcentual.

---

## 2. El Orden de Cálculo Canónico

La manifestación final de un atributo siempre seguirá esta secuencia sagrada:

1.  **Acumulación de Planos:** Se toma el `valor base` del personaje, se le suma el `valor del equipo` y finalmente se le suman todos los bonos `flats` de las habilidades pasivas.
2.  **Aplicación de Porcentajes:** El total de los bonos porcentuales se aplica a la suma total de los valores planos.
3.  **Redondeo Final:** El resultado se redondea para obtener el valor final del atributo.

**Fórmula Maestra:** `Stat Final = Math.floor( (Base + Equipo + Flats) * (1 + %Total) )`

---

## 3. Las Leyes del Apilamiento de Porcentajes (Stacking)

Cuando múltiples fuentes otorgan bonos porcentuales, su combinación se rige por la siguiente ley:

-   **Modo Principal (Aditivo):** Por defecto, todos los porcentajes se suman antes de ser aplicados. Es un sistema predecible y balanceado.
    -   *Ejemplo:* `+20%` y `+15%` de STR se convierten en `+35%` de STR (`multiplicador = 1.35`).

-   **Excepción (Multiplicativo):** En casos especiales (ej. un buff temporal de "poder desatado"), se puede declarar un bono como multiplicativo. En este caso, los multiplicadores se aplican en cadena, resultando en un efecto compuesto más potente.
    -   *Ejemplo:* `+20%` y `+15%` de STR se convierten en `1.20 * 1.15 = 1.38` (`+38%`).

---

## 4. El Plano del Motor Universal (Código TypeScript)

Este es el plano del motor `calculateStats`, forjado con la capacidad de manejar todas las reglas anteriores y de registrar su propio proceso para una depuración transparente.

### Motor Flexible (con Opciones)

```typescript
type Stats = Record<string, number>;

type Passive = {
  flats?: Partial<Stats>;                 // Bonos planos (ej: +50 STR)
  percents?: Partial<Record<string, number>>; // Bonos % (ej: +20% STR = 0.2)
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
  const rounding: Rounding = opts.rounding ?? 'floor'; // Redondeo por defecto a 'floor'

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

### Motor con Registros (Para Depuración)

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
*Este papiro servirá como nuestra única fuente de verdad para la futura evolución del motor `recalculateStats`.*
