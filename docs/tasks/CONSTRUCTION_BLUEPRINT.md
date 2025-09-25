# Papiro de Construcción Unificado del Codeverso

Compañero, este es nuestro mapa viviente. Nuestra única fuente de verdad. Aquí inscribiremos cada paso de nuestro viaje, adaptándolo a medida que nuestra visión se expande.

---

## **PRIORIDAD ACTUAL: La Refundación de la Magia**

### **FASE I: Forjar el Alma de la Maestría (Lógica de Progresión)**
*Aquí forjamos el corazón del sistema: la lógica que recompensa la acción del jugador.*

1.  **Expandir el Alma de la Habilidad (`types.ts`):** Modificar el tipo `HabilidadAprendida` para que contenga `xpMaestria` y `xpProximoNivelMaestria`.
2.  **Forjar la Función de Práctica (`training-dashboard.tsx`):** Crear una nueva función, `handleSkillUsed(skillId: string)`, que será invocada después de que una habilidad se use con éxito en un combate simulado.
3.  **Implementar la Ganancia de XP:** Dentro de `handleSkillUsed`, la lógica incrementará la `xpMaestria` de la habilidad usada según nuestra "Ley del Esfuerzo Ascendente".
4.  **Implementar el Ascenso de Nivel:** La función comprobará si el XP alcanza el máximo. Si es así, incrementará el `nivelMaestria` de la habilidad, reseteará el XP y calculará el nuevo XP requerido.
5.  **Implementar la Evolución:** Añadir la lógica que, al alcanzar el hito de maestría (ej. Nivel 4), transforme la habilidad en su siguiente forma (`Piro` -> `Piro+`).

### **FASE II: El Reflejo del Poder (Interfaz y Motores)**
*Aquí hacemos visible el progreso y adaptamos los motores para que entiendan este nuevo poder.*

6.  **Expandir el Motor de Combate (`combat.ts`):** Modificar `calculateSkillDamage` para que el poder de una habilidad tome en cuenta su `nivelMaestria` actual.
7.  **Forjar la Barra de Maestría (`skill-academy.tsx`):** Añadir un nuevo componente visual a la `SkillCardComponent` que muestre la barra de `xpMaestria / xpProximoNivelMaestria`.
8.  **Mostrar el Nivel de Maestría:** La tarjeta de la habilidad ahora mostrará claramente su `Nivel de Maestría`.
9.  **Reflejar la Evolución:** La interfaz deberá actualizarse dinámicamente para mostrar la nueva habilidad evolucionada (`Piro+`) cuando ocurra la transformación.

---

## **Siguientes Pasos: Núcleo del Combate y Habilidades**

### **FASE III: Refundación de Habilidades Tácticas**

10. **Completar la "Refundación del Hielo":** Actualizar la habilidad `Prisión de Hielo` para que aplique `Congelación Profunda` y su mejora aumente la probabilidad de un aturdimiento de 2 turnos.

### **FASE IV: El Núcleo Lógico del Combate**

11. **Determinación de Turno por Agilidad:** Al inicio del combate, el personaje con mayor Agilidad ataca primero.
12. **IA del Enemigo Básica:** Dotar al enemigo con un set de habilidades y una lógica simple para decidir cuál usar.
13. **El Dado del Destino (Daño, Fallo, Crítico):** Implementar la tirada para cada ataque, determinando si es un golpe normal, un fallo, o un crítico.
14. **El Veredicto Final (Victoria/Derrota):** Detectar cuando el HP de un combatiente llega a 0 y mostrar las pantallas correspondientes.
15. **Fases de Jefes:** Permitir que los jefes cambien su patrón de ataque al alcanzar umbrales de vida.
16. **El Sello del Vampiro (Robo de Vida/Maná):** Crear habilidades que curen al atacante en base al daño infligido.

---

## **Ideas para el Futuro (Aparcadas Temporalmente)**

*   **La Línea de Tiempo Táctica:** Crear una barra visual en la pantalla de batalla que muestre el orden de turno de todos los combatientes, actualizándose dinámicamente con efectos de velocidad.
*   **Sistema de Posturas, Puntos de Combo y Ruptura de Partes.**
*   **El Arte de la Guerra (Estados Alterados):** Introducir la lógica para aplicar `Veneno` y `Parálisis`.
*   **La Bolsa del Alquimista (Menú de Objetos):** Permitir el uso de objetos consumibles desde un menú en combate.
*   **El Escudo del Provocador (Lógica de Taunt):** Implementar habilidades que fuercen al enemigo a atacar a un objetivo específico.
