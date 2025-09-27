# Grimorio de Leyes del Novato: La Senda del Amanecer

Arquitecto, este es el papiro que consagra las reglas únicas y especiales que rigen a la clase Novato. Es una clase diseñada no solo para introducir, sino para proteger y guiar al aventurero en sus primeros pasos por el Codeverso.

---

## 1. La Ley del Potencial Infinito (Economía de Recursos)

- **Principio:** Un héroe naciente no debe ser limitado por las ataduras de los recursos mortales. Su potencial es su único límite.
- **Implementación:**
    - **Coste Cero:** Las habilidades del Novato **no consumen Maná ni Energía**. Su uso es ilimitado, permitiendo la experimentación constante sin penalización.

## 2. La Ley de la Maestría Intuitiva (Progresión de Habilidades)

- **Principio:** El poder del Novato florece con la experiencia general, no con la práctica repetitiva de una sola técnica. Su maestría es un reflejo directo de su crecimiento como aventurero.
- **Implementación:**
    - **Maestría por Nivel de Job:** El `nivelMaestria` de TODAS las habilidades del Novato es igual a su `nivelJob` actual. Si el Novato es Job Lv. 3, todas sus habilidades son de maestría 3.
    - **Límite de Dominio:** La maestría de las habilidades del Novato tiene un tope. Aunque el Novato puede alcanzar el Nivel de Job 10, la maestría de sus habilidades no puede superar el **Nivel 5**.
    - **Tope de Job:** El `nivelJob` del Novato está limitado a **10**. No puede progresar más allá, incentivando la transición a una clase avanzada.

## 3. La Ley de la Recompensa Continua (Incentivos de Progreso)

- **Principio:** Cada paso en el viaje del Novato, incluso después de alcanzar su límite de poder, debe ser recompensado.
- **Implementación:**
    - **Recompensas Post-Maestría:** Al subir de nivel de Job a partir del **Nivel 6**, el Novato recibirá recompensas adicionales, como Códex y objetos consumibles (pociones, etc.).
    - **Tesoro por Nivel:** Con cada nivel de personaje que suba, el Novato ganará una cantidad de Códex, hasta un máximo acumulado de **3000 Códex**, asegurando que llegue a la primera ciudad con recursos para comerciar.

## 4. La Ley de la Cuna del Héroe (Equipo y Estadísticas)

- **Principio:** El Novato es especial. Está destinado a la grandeza y el universo conspira para que sobreviva y prospere.
- **Implementación:**
    - **Paquete de Inicio:** Al comenzar su viaje, la Princesa Elara le otorgará un conjunto completo de equipo de Novato y un paquete de 20 pociones de curación y 20 de maná.
    - **Crecimiento Exponencial:** Por cada nivel de personaje, además de los puntos de atributo normales para distribuir, el Novato gana un bono pasivo de **+15 a TODAS sus estadísticas base**.
    - **Resiliencia Superior:** El crecimiento de sus Puntos de Vida (HP) por nivel es porcentualmente mayor al de cualquier otra clase.
    - **Inmortalidad del Aprendiz:** El HP del Novato no puede bajar de 1. No puede morir. Al ser "derrotado" en combate, se retira de la batalla pero no sufre las penalizaciones de la muerte.
    - **Arsenal Restringido:** El Novato solo puede equipar objetos designados como de clase "Novato" o "Cualquiera". No puede empuñar los artefactos especializados de las clases avanzadas.

## 5. La Ley de la Acción Pura (Arsenal de Habilidades)

- **Principio:** La senda del Novato es una de acción y reacción, no de poder pasivo o momentos culminantes. Su fuerza reside en la versatilidad constante, no en la especialización.
- **Implementación:**
    - El Novato **solo puede aprender y utilizar habilidades Activas** (Daño, Curación, Buff, Debuff).
    - La clase Novato **no tiene acceso a Habilidades Pasivas ni a Habilidades Ultimate**. Estas formas de poder más complejas están reservadas para las clases avanzadas.

## 6. La Ley del Alma Única (La Transición Irreversible)

- **Principio:** La senda del Novato es un prólogo, un recuerdo que se deja atrás para abrazar un nuevo destino.
- **Implementación:**
    - **Camino de un Solo Sentido:** Una vez que el jugador equipa un Códex de Alma de una clase avanzada (Guerrero, Mago, etc.), la transformación es permanente. El Códex del Novato se desvanece; no se puede volver a equipar.
    - **El Ritual de Renacimiento:** Al cambiar de clase:
        1.  **Purga de Estadísticas:** Todos los bonos de +15 por nivel y cualquier otra estadística ganada como Novato se eliminan.
        2.  **Purga de Talentos:** Todas las habilidades aprendidas como Novato se desactivan y sus bonificaciones se eliminan para evitar desequilibrios.
        3.  **Implantación del Alma:** Las estadísticas base de la nueva clase reemplazan a las del Novato.
        4.  **Devolución del Poder:** Todos los puntos de atributo que el jugador asignó manualmente se devuelven a la reserva de `puntosDisponibles`, permitiéndole moldear su nuevo ser desde cero.

---
*Este grimorio define la experiencia única del Novato, asegurando que su viaje sea una introducción justa, poderosa y memorable al vasto universo del Codeverso.*
