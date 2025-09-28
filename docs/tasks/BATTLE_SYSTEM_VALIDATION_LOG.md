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

---
*(La bitácora espera nuevas mecánicas para poner a prueba.)*
