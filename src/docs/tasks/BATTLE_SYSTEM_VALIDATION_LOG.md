# Bitácora de Validación en Batalla

Arquitecto, este pergamino registrará todas aquellas mecánicas y habilidades cuyo verdadero poder y funcionamiento solo pueden ser observados y validados en el fragor de un combate real.

---

### Mecánicas en Espera de Validación:

1.  **Habilidad: `Manos Rápidas`**
    -   **Objetivo de la Prueba:** Verificar que la habilidad puede interactuar con el inventario de un `Enemy` y transferir un objeto al `Personaje` si la tirada de `Destreza` vs `Suerte` es exitosa.
    -   **Condición de Victoria:** El objeto aparece en el inventario del jugador y desaparece del botín potencial del enemigo.

2.  **Mecánica: Multi-Golpe (`Corte Rápido`)**
    -   **Objetivo de la Prueba:** Implementar y verificar que una sola habilidad puede ejecutar múltiples ataques en secuencia, cada uno con sus propios modificadores y mostrando un evento de daño individual.
    -   **Condición de Victoria:** Al usar `Corte Rápido`, el enemigo recibe dos golpes, con el segundo teniendo una probabilidad de crítico aumentada. Dos números de daño flotan desde el objetivo.

3.  **Habilidad: `Golpe Doble`**
    -   **Objetivo de la Prueba:** Confirmar que al usar la habilidad, el motor de combate (`calculateSkillDamage`) aplica correctamente el multiplicador de daño x2 después de todos los demás cálculos.
    -   **Condición de Victoria:** El número de daño flotante que aparece sobre el objetivo es el doble del daño base que infligiría un ataque normal con el mismo poder y estadísticas. El cooldown de 4 turnos se activa correctamente.

4.  **Habilidad: `Grito Desafiante`**
    -   **Objetivo de la Prueba:** Confirmar que al usar la habilidad, se aplica el efecto `provocacion` al objetivo y el `buff` de defensas sobre el Guerrero, y que ambos efectos se pueden verificar en la UI (cuando los indicadores de estado se implementen).
    -   **Condición de Victoria:** La IA del enemigo (una vez implementada) prioriza atacar al Guerrero. Un icono de buff aparece sobre el Guerrero.

5.  **Habilidad Pasiva: `Voluntad del Coloso`**
    -   **Objetivo de la Prueba:** Verificar que la curación por turno (`HoT`) otorgada por la habilidad se aplica correctamente al inicio de cada turno del personaje en combate.
    -   **Condición de Victoria:** Al inicio del turno del Guerrero, un número de curación verde flota desde su sprite, y su barra de vida se incrementa por el valor correspondiente a `curacionRegeneracionVitalPorTurno`.

---
*(La bitácora espera nuevas mecánicas para poner a prueba.)*
