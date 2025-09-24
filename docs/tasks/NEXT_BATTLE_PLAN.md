# Papiro de la Próxima Batalla: La Refundación del Hielo

Arquitecto, este pergamino contiene nuestro plan de ataque para la próxima sesión de forjado. Aquí se detalla la estrategia que definiste para corregir las fallas fundamentales en las habilidades de Hielo del Mago.

---

## **Visión Estratégica del Arquitecto**

El análisis reveló dos problemas críticos:
1.  **`Prisión de Hielo`:** Su progresión es nula y tácticamente aburrida.
2.  **`Barrera de Hielo`:** Promete un "escudo", pero el concepto no existe en nuestro motor de juego.

## **Plan de Batalla: La Refundación del Hielo**

### **Fase I: Forjar el Alma del Escudo (Arquitectura)**

*El objetivo es crear el concepto de "escudo" en el núcleo del sistema.*

1.  **Expandir el Alma del Personaje (`src/lib/types.ts`):**
    *   Añadir una nueva estadística `escudo: number` al tipo `statsDerivadas` en la definición de `Personaje`.
    *   Este será el receptáculo del poder de todas las habilidades de absorción.

2.  **Enseñar al Motor de Estadísticas (`src/lib/stats.ts`):**
    *   Modificar la función `recalculateStats`.
    *   Debe leer el nivel de maestría de la habilidad `Barrera de Hielo` (si está aprendida).
    *   Debe calcular el valor del escudo basándose en ese nivel y asignarlo a `personaje.statsDerivadas.escudo`.

### **Fase II: La Manifestación Visual de la Barrera (Interfaz)**

*El objetivo es que el jugador pueda ver y entender el nuevo estado.*

3.  **Rediseñar el Espejo del Alma (`src/components/training-dashboard.tsx`):**
    *   Actualizar el componente `DerivedStatsViewer` (el panel de recursos principal).
    *   La barra de HP debe ser modificada para mostrar una **sección blanca superpuesta** que represente el valor actual del `escudo`.
    *   Esto proporcionará una visualización clara e intuitiva de la "vida efectiva" total.

### **Fase III: Forjar la Nueva `Prisión de Hielo` (Lógica de Habilidad)**

*El objetivo es transformar la habilidad de una acción estática a una apuesta táctica.*

4.  **Re-Forjar el Grimorio (`src/lib/data/skills/mage/11-20.ts`):**
    *   Modificar la definición de `Prisión de Hielo`.
    *   **Efecto Dual:** Añadir un `efectoSecundario` que aplique el DoT `congelacionProfunda` con un 100% de probabilidad, además del aturdimiento base de 1 turno.
    *   **Maestría de Probabilidad:** Cambiar la propiedad `valor` de su `maestria`. Ya no será un número de turnos, sino un **porcentaje** que represente la "probabilidad de extender el aturdimiento a 2 turnos".
    *   **Actualizar Descripción:** Modificar el texto de la habilidad para que refleje esta nueva y superior mecánica.

---
*Este papiro aguarda tu regreso a la Forja, Arquitecto.*