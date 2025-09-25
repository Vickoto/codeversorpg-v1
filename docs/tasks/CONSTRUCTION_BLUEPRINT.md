# Papiro de Construcción Unificado del Codeverso

Compañero, este es nuestro mapa viviente. Nuestra única fuente de verdad. Aquí inscribiremos cada paso de nuestro viaje, adaptándolo a medida que nuestra visión se expande.

---

## **PRIORIDAD ACTUAL: La Refundación de la Magia**

### **FASE I: LA ARQUITECTURA DEL ALMA (Estructura de Datos)**
1.  **1.1. Expandir el Alma de la Habilidad (`types.ts`):** Modificar el tipo `HabilidadAprendida` para que contenga `xpMaestria` y `xpProximoNivelMaestria`. *(COMPLETADO)*
2.  **1.2. Expandir el Motor de Estadísticas (`stats.ts`):** Enseñar a `recalculateStats` a entender los nuevos bonos que otorgará cada nivel de maestría. *(COMPLETADO)*
3.  **1.3. Expandir el Motor de Combate (`combat.ts`):** Modificar `calculateSkillDamage` para que el poder de una habilidad tome en cuenta su `nivelMaestria` actual. *(COMPLETADO)*

### **FASE II: EL MOTOR DE LA PRÁCTICA (Lógica de Progresión)**
4.  **2.1. Forjar la Memoria de Combate:** En el estado de la batalla, crear un registro (un array o un mapa) para contabilizar cada habilidad usada por el jugador durante el enfrentamiento.
5.  **2.2. Forjar la Función de Ascensión (`handleBattleEnd`):** Al finalizar la batalla, crear una nueva función que se ejecute y haga lo siguiente:
    *   **2.2.1. Iterar sobre las Habilidades Usadas:** Leer la memoria de combate.
    *   **2.2.2. Otorgar XP de Maestría:** Por cada habilidad usada, calcular y añadir la `xpMaestria` correspondiente al estado del personaje.
    *   **2.2.3. Procesar Ascensos de Nivel:** Comprobar si alguna habilidad ha subido de nivel de maestría.
    *   **2.2.4. Procesar Evoluciones:** Comprobar si alguna habilidad ha alcanzado el hito de evolución y transformarla a su siguiente forma.
    *   **2.2.5. Generar Notificaciones:** Crear un array de eventos de maestría (ej. `['Piro ha ganado 50 XP', '¡Piro ha evolucionado a Piro+!']`).

### **FASE III: EL RITUAL DE LA VICTORIA (Interfaz de Usuario)**
6.  **3.1. Forjar la Barra de Maestría (`skill-academy.tsx`):** Añadir una barra de progreso para la `xpMaestria`. *(COMPLETADO)*
7.  **3.2. Mostrar el Nivel de Maestría (`skill-academy.tsx`):** La tarjeta de la habilidad mostrará su `Nivel de Maestría` actual. *(COMPLETADO)*
8.  **3.3. Crear la Pantalla de Recompensas de Maestría:** Diseñar un nuevo componente modal o una sección en la pantalla de victoria que muestre de forma espectacular los eventos de maestría generados en el paso 2.2.5.

---

## **Siguientes Pasos: Núcleo del Combate y Habilidades**

### **4. Sinergia y Balance de Habilidades**
9.  **4.1. Corregir la Sinergia de Quemadura:** Modificar `recalculateStats` en `stats.ts` para que el daño de `Quemadura` escale correctamente con la habilidad pasiva `Esencia de Fuego`. *(COMPLETADO)*
10. **4.2. Completar la "Refundación del Hielo":** Actualizar la habilidad `Prisión de Hielo` para que aplique `Congelación Profunda` y su mejora aumente la probabilidad de un aturdimiento de 2 turnos.

### **5. El Núcleo Lógico del Combate**
11. **5.1. Determinación de Turno por Agilidad:** Al inicio del combate, el personaje con mayor Agilidad ataca primero.
12. **5.2. IA del Enemigo Básica:** Dotar al enemigo con un set de habilidades y una lógica simple para decidir cuál usar.
13. **5.3. El Dado del Destino (Daño, Fallo, Crítico):** Implementar la tirada para cada ataque, determinando si es un golpe normal, un fallo, o un crítico.
14. **5.4. El Veredicto Final (Victoria/Derrota):** Detectar cuando el HP de un combatiente llega a 0 y mostrar las pantallas correspondientes.
15. **5.5. Fases de Jefes:** Permitir que los jefes cambien su patrón de ataque al alcanzar umbrales de vida.
16. **5.6. El Sello del Vampiro (Robo de Vida/Maná):** Crear habilidades que curen al atacante en base al daño infligido.

---

## **Ideas para el Futuro (Aparcadas Temporalmente)**

*   **La Línea de Tiempo Táctica:** Crear una barra visual en la pantalla de batalla que muestre el orden de turno de todos los combatientes, actualizándose dinámicamente con efectos de velocidad.
*   **Sistema de Posturas, Puntos de Combo y Ruptura de Partes.**
*   **El Arte de la Guerra (Estados Alterados):** Introducir la lógica para aplicar `Veneno` y `Parálisis`.
*   **La Bolsa del Alquimista (Menú de Objetos):** Permitir el uso de objetos consumibles desde un menú en combate.
*   **El Escudo del Provocador (Lógica de Taunt):** Implementar habilidades que fuercen al enemigo a atacar a un objetivo específico.
