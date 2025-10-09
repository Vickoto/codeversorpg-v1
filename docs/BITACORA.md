# Bitácora de la Forja

Este es nuestro registro de batalla contra los errores. Cada vez que superemos un desafío técnico o un bug, anotaremos aquí la lección aprendida para no repetir los mismos fallos.

---

**[Consulta el Archivo de la Bitácora (Ciclos Anteriores)](./BITACORA_ARCHIVADA.md)**

---

**Fecha:** 5 de Octubre de 2025

**PROTOCOLO: Bitácora de Implementación – HUD y Experiencia del Crisol**

**Componentes principales:**

*   **DiagnosticPanel:** Panel de diagnóstico del jugador que muestra HP, MP, EXP Vida y EXP Alma.
    *   Muestra ciclos de simulación.
    *   Incluye bitácora mínima de log de subidas de nivel (vida/alma) con fecha.
    *   Botón para expandir/contraer la bitácora.
*   **VitalBar:** Barra individual de recursos o experiencia.
    *   HP/MP: barras de recursos sin partículas ni efectos especiales.
    *   EXP Vida/Alma: barras de experiencia con pulsos sutiles al subir EXP (aunque sea 0.1%).
    *   Colores diferenciados: verde (HP), azul (MP), cyan (EXP Vida), violeta (EXP Alma).
    *   Por defecto, se muestra porcentaje con un decimal.
*   **LevelUpWatcher:** Observa subidas de nivel y activa efectos de glow en el panel.
*   **useTrainingLoop:** Hook que mantiene el estado de la simulación:
    *   snapshot del jugador (HP, MP, EXP, niveles).
    *   ciclo de simulación.
    *   tickSimulation() que simula ganancia de EXP y regeneración de recursos.

**Efectos visuales y UX:**

*   **EXP:** pulsos sutiles en la barra para indicar progreso.
*   **HP/MP:** sin partículas, solo animación de barra.
*   **Notificaciones de nivel:** solo suena cuando se sube de nivel.
*   **Bitácora mínima:** muestra solo eventos importantes (subidas de nivel) con fecha.

**Errores solucionados durante la implementación:**

*   Confusión entre exportaciones por defecto y nombradas (DiagnosticPanel).
*   Problemas con deepCopy y snapshot inicial.
*   Separación de barras de recursos y EXP para no aplicar partículas en HP/MP.

**Decisiones de diseño importantes:**

*   Mantener pulsos sutiles en EXP en lugar de partículas complejas, para no sobrecargar visualmente.
*   Bitácora minimalista para registrar solo eventos significativos del jugador.
*   Distinción clara de colores para recursos y experiencia.
*   Sin sonido repetitivo en EXP; solo en subida de nivel.

---
### Formato de Entrada:

**Fecha:** [Fecha del registro]

**Problema:**
[Descripción concisa del error o problema encontrado.]

**Solución:**
[Explicación de la solución implementada y el razonamiento detrás de ella.]

**Lección Aprendida:**
[La moraleja o el principio que extraemos de este evento.]

---
