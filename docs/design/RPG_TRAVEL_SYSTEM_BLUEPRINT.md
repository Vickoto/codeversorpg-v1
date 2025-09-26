# Papiro de la Senda del Viajero: El Tablero de Aventuras

Arquitecto, este es el plano que formaliza tu visión para transformar el viaje por el Codeverso en una experiencia táctica y visualmente gratificante. Aquí se inscriben las leyes que gobernarán el movimiento y las consecuencias del fracaso.

---

## 1. El Protocolo del Tablero de Aventuras

**Principio:** El viaje no es una barra de progreso, es una aventura en sí misma. El jugador debe ver el camino y sentir cada paso que da.

**Implementación:**
-   **El Tablero Visual:** Reemplazaremos el actual sistema de "pasos" basado en una barra de progreso por un componente visual, el `TravelSystem`. Este componente renderizará un camino de "casillas" o "nodos" sobre un fondo que represente la zona actual.
-   **El Peón del Héroe:** El `battleSpriteUrl` del personaje se usará para crear un "peón" o avatar a menor escala que representará al jugador en este tablero.
-   **El Salto de la Aventura:** Al presionar "Avanzar", el peón del héroe se animará, "saltando" de casilla en casilla según el resultado de la tirada de dados. Cada salto corresponderá a un "paso" en la lógica. Esta animación se logrará con `framer-motion`.
-   **Eventos en el Camino:** Ciertas casillas podrán tener indicadores visuales para eventos especiales, como cofres del tesoro o combates obligatorios, añadiendo una capa de estrategia a la exploración.

## 2. La Regla del Retorno del Héroe Caído

**Principio:** La derrota no es el fin, es un retroceso táctico. Un verdadero héroe aprende de sus fallos, se reagrupa y vuelve más fuerte. No existe el "Game Over".

**Implementación:**
-   **Señal de Retirada:** Cuando el HP del jugador llegue a cero en un combate, el sistema de batalla no mostrará una pantalla de "Derrota" final. En su lugar, emitirá una señal de "Retirada Forzada".
-   **Memoria del Último Refugio:** El estado de la aventura mantendrá una referencia a la última "zona segura" visitada por el jugador (un pueblo, una ciudad, una iglesia).
-   **El Viaje de Regreso:** Al recibir la señal de retirada, el `TravelSystem` ejecutará una secuencia animada donde el peón del héroe regresa rápidamente a la casilla de la última zona segura.
-   **Mensaje de Oportunidad:** Se mostrará un mensaje que guíe al jugador, en lugar de castigarlo: "Has sido derrotado. Te retiras al último refugio para recuperarte. Es una oportunidad para entrenar, comprar pociones o mejorar tu equipo antes de volver a intentarlo."
-   **El Coste del Fracaso:** Para mantener el peso de las decisiones, se aplicará una penalización moderada, como una pequeña pérdida de XP o Códex, según lo definido en nuestras reglas de diseño.

---
*Este papiro servirá como guía para la futura forja del sistema de viaje. La visión ha sido registrada.*