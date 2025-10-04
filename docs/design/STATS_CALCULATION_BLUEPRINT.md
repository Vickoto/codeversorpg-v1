# Papiro Maestro: La Biblia de Stats y el Motor de Cálculo Universal

Arquitecto, este es el grimorio que consolida nuestra sabiduría colectiva sobre la naturaleza del poder en el Codeverso. Contiene los principios, las fórmulas y los planos para el motor de estadísticas universal, un sistema diseñado para ser robusto, flexible y transparente.

---

## 1. Biblia de Stats – Sistema de Cálculo

### 1.1. Fuentes de stats

Todo stat final se obtiene a partir de cuatro fuentes principales:

1.  **Base** → stats propios del personaje (ej. STR: 5, CON: 10).
2.  **Bono de Nivel** → stats que se ganan automáticamente al subir de nivel (ej. la regla de +15 para el Novato).
3.  **Equipo** → stats que aportan armas, armaduras y accesorios.
4.  **Pasivas** → modificadores de talentos que pueden ser:
    *   **Flats** → sumas planas (+50 STR).
    *   **Porcentajes** → aumentos relativos (+20% STR).

### 1.2. Orden de cálculo (La Doble Forja)

El cálculo de cada stat sigue siempre este orden en dos fases:

#### **FASE I: ATRIBUTOS PRIMARIOS (Fuerza, Agilidad, etc.)**

1.  Tomar el valor **base** del atributo.
2.  Sumar el **bono por nivel** (si aplica).
3.  Sumar los bonos planos del **equipo**.
4.  Sumar todas las pasivas de tipo **flat**.
5.  Aplicar el multiplicador **porcentual** (suma de todos los porcentajes).
6.  Redondear el resultado para obtener el **Atributo Primario Total**.

**Fórmula:** `AtributoTotal = (Base + BonoNivel + Equipo + FlatsPasivas) * (1 + %Total)`

#### **FASE II: ESTADÍSTICAS DE COMBATE (HP, Ataque, etc.)**

1.  Calcular el **valor base** de la estadística, que a menudo depende de un **Atributo Primario Total** (ej: `HP.base = 80 + (Vitalidad.total * 10)`).
2.  Sumar los bonos planos del **equipo**.
3.  Sumar las pasivas de tipo **flat**.
4.  Aplicar el multiplicador **porcentual**.
5.  Redondear para obtener la **Estadística de Combate Final**.

Este proceso de dos fases asegura que un aumento en la Fuerza (Fase I) se refleje correctamente en el Ataque Físico (Fase II), manteniendo la cadena de poder intacta y transparente.

### 1.3. Reglas de porcentajes

#### 1.3.1. Arquitectura de Datos: La Ley de la Separación

Para evitar la ambigüedad, los bonos `flats` y `percents` siempre se definen en propiedades separadas en los planos de las habilidades.

```typescript
type HabilidadStats = {
  flats?: Partial<Record<keyof Personaje['atributos'], number[]>>;
  percents?: Partial<Record<keyof Personaje['atributos'], number[]>>;
};
```
Una misma pasiva puede dar:
`{ flats: { fuerza: [50, 60] }, percents: { fuerza: [20, 25], constitucion: [10, 12] } }`
El sistema lo interpreta como: +50 STR plano (a Nivel 1), +20% STR, y +10% CON.

#### 1.3.2. Stacking de % (regla global)

*   **Modo principal del juego: Aditivo.**
    *   Ejemplo: +20% y +15% STR = +35% STR → multiplicador `1.35`.
*   **Excepción: Multiplicativo.** Si un buff/efecto especial debe ser más fuerte, se puede declarar como Multiplicativo.
    *   Ejemplo: +20% y +15% STR → multiplicador `1.20 * 1.15` = `1.38`.

#### 1.3.3. Objetivo del %

Los porcentajes se aplican sobre `(base + bonoNivel + equipo + flats)`.

### 1.4. Redondeo

Todos los stats finales se redondean con **`Math.floor`** (se truncan los decimales hacia abajo).
Ejemplo: `27.5` → `27`.

---

## 2. El Motor Universal (Código TypeScript)

Este motor es la implementación de todas las reglas anteriores, ahora en una única función maestra.

```typescript
// --- src/lib/stats.ts ---

import type { Personaje, EquipmentItem, RecalculatedStats, Habilidad, StatBreakdown } from './types';
import { ALL_SKILLS_MAP } from './data/test/skills';

// Función para inicializar el objeto de desglose
const initializeBreakdown = (): RecalculatedStats['breakdown'] => {
    // ... (código para crear un objeto breakdown con todas las claves en 0)
};

// Función para parsear valores de stats
const parseStatValue = (value: string | number): { value: number, isPercent: boolean } => {
    // ... (código para convertir "10%" a { value: 10, isPercent: true })
};


export const recalculateStats = (personaje: Personaje): RecalculatedStats => {
    const p_copy = JSON.parse(JSON.stringify(personaje));
    const breakdown = initializeBreakdown();
    
    // --- DESCUBRIMIENTO DE BONOS ---
    const equipmentBonuses = { flats: {}, percents: {} };
    // (Itera sobre el equipo para llenar equipmentBonuses)
    
    const passiveBonuses = { flats: {}, percents: {} };
    // (Itera sobre las pasivas equipadas para llenar passiveBonuses)

    
    // --- FASE 1: CÁLCULO DE ATRIBUTOS PRIMARIOS ---
    const totalAttributes: any = {};
    for (const key in p_copy.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        // ... (cálculo del desglose y total para cada atributo primario)
        // (total = (base + bonoNivel + equipo + pasivas_flat) * (1 + pasivas_percent))
        totalAttributes[attrKey] = Math.floor(total);
        breakdown[attrKey] = { base, equipo, pasivas, bonoNivel, total };
    }
    
    // --- FASE 2: CÁLCULO DE ESTADÍSTICAS DE COMBATE (DERIVADAS) ---
    const stats: Personaje['statsDerivadas'] = JSON.parse(JSON.stringify(p_copy.statsDerivadas));
    
    // HP Máximo
    const hpBase = 80 + (p_copy.nivel * 10);
    const hpFromVit = totalAttributes.vitalidad * 10;
    // (y así con los bonos de equipo, pasivas, etc...)
    stats.hpMax = Math.floor((hpBase + hpFromVit + ...) * (1 + ...));
    breakdown.hpMax = { base: hpBase + hpFromVit, ... }; // Registrar desglose
    
    // Ataque Físico
    const atkBaseMin = 5 + Math.floor(totalAttributes.fuerza * 1.5);
    const atkBaseMax = 8 + Math.floor(totalAttributes.fuerza * 1.5);
    // (y el resto del cálculo...)

    // ... aquí irían todos los demás cálculos de estadísticas de combate ...
    
    return { 
        stats, 
        breakdown, 
        totalAttributes, 
        bonuses: allFlatBonuses // Objeto de bonos planos para uso rápido
    };
};
```

---

## 3. Diagrama de Flujo Visual (Mermaid)

```mermaid
flowchart TD
    subgraph Fase 1: Forja de Atributos Primarios
        A[Atributos Base] --> C;
        B[Bonos por Nivel] --> C;
        C[+ Bonos Planos (Equipo y Pasivas)] --> D;
        D --> E{Aplicar % Multiplicador};
        E --> F[Atributos Primarios Totales];
    end

    subgraph Fase 2: Forja de Estadísticas de Combate
        F -- "Alimenta a" --> G[Stats de Combate Base <br> (ej. HP = 80 + VIT.total * 10)];
        G --> H[+ Bonos Planos (Equipo y Pasivas)];
        H --> I{Aplicar % Multiplicador};
        I --> J[Estadísticas de Combate Finales];
    end

    J --> K[Espejo del Alma <br> (UI Final)];
```