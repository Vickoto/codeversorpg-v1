# Papiro de Construcción Unificado del Codeverso

Compañero, este es nuestro mapa viviente. Nuestra única fuente de verdad. Aquí inscribiremos cada paso de nuestro viaje, adaptándolo a medida que nuestra visión se expande.

---

## **PRIORIDAD ACTUAL: La Ley de la Maestría Ascendente**

### **FASE I: EL NÚCLEO LÓGICO (La Máquina de Batalla)**
*(Completado)*

### **FASE II: EL MOTOR DE LA PRÁCTICA (Lógica de Progresión)**
1.  **2.1. Forjar la Memoria de Combate:** En el estado de la batalla, crear un registro (un array o un mapa) para contabilizar cada habilidad usada por el jugador durante el enfrentamiento.
2.  **2.2. Forjar la Función de Ascensión (`handleBattleEnd`):** Al finalizar la batalla, crear una nueva función que se ejecute y haga lo siguiente:
    *   **2.2.1. Iterar sobre las Habilidades Usadas:** Leer la memoria de combate.
    *   **2.2.2. Otorgar XP de Maestría:** Por cada habilidad usada, calcular y añadir la `xpMaestria` correspondiente al estado del personaje.
    *   **2.2.3. Procesar Ascensos de Nivel:** Comprobar si alguna habilidad ha subido de nivel de maestría.
    *   **2.2.4. Procesar Evoluciones:** Comprobar si alguna habilidad ha alcanzado el hito de evolución y transformarla a su siguiente forma.
    *   **2.2.5. Generar Notificaciones:** Crear un array de eventos de maestría (ej. `['Piro ha ganado 50 XP', '¡Piro ha evolucionado a Piro+!']`).

### **FASE III: EL REFLEJO DEL PODER (Interfaz de Usuario)**
3.  **3.1. Forjar la Barra de Maestría (`skill-academy.tsx`):** Añadir una barra de progreso para la `xpMaestria`. *(COMPLETADO)*
4.  **3.2. Mostrar el Nivel de Maestría (`skill-academy.tsx`):** La tarjeta de la habilidad mostrará su `Nivel de Maestría` actual. *(COMPLETADO)*
5.  **3.3. Crear la Pantalla de Recompensas de Maestría:** Diseñar un nuevo componente modal o una sección en la pantalla de victoria que muestre de forma espectacular los eventos de maestría generados en el paso 2.2.5.

---

## **Siguientes Pasos: Balance y Sistemas Fundamentales**

### **6. Sistema de Balance y Economía**
6.  **6.1. La Ley del Sacrificio Ascendente:** Diseñar e implementar un sistema donde el coste de Maná/Energía de las habilidades aumente con su `nivelMaestria`, de forma proporcional al poder ganado y al maná promedio del jugador en esos niveles.

### **7. Sinergia y Habilidades**
7.  **7.1. Refundación del Hielo:** Actualizar la habilidad `Prisión de Hielo` para que aplique `Congelación Profunda` y su mejora aumente la probabilidad de un aturdimiento de 2 turnos.

### **8. El Núcleo Lógico del Combate**
8.  **8.1. Determinación de Turno por Agilidad:** Al inicio del combate, el personaje con mayor Agilidad ataca primero.
9.  **8.2. IA del Enemigo Básica:** Dotar al enemigo con un set de habilidades y una lógica simple para decidir cuál usar.
10. **8.3. El Dado del Destino (Daño, Fallo, Crítico):** Implementar la tirada para cada ataque, determinando si es un golpe normal, un fallo, o un crítico.
11. **8.4. El Veredicto Final (Victoria/Derrota):** Detectar cuando el HP de un combatiente llega a 0 y mostrar las pantallas correspondientes.
12. **8.5. Fases de Jefes:** Permitir que los jefes cambien su patrón de ataque al alcanzar umbrales de vida.
13. **8.6. El Sello del Vampiro (Robo de Vida/Maná):** Crear habilidades que curen al atacante en base al daño infligido.

---

## **Ideas para el Futuro (Aparcadas Temporalmente)**

*   **La Línea de Tiempo Táctica:** Crear una barra visual en la pantalla de batalla que muestre el orden de turno de todos los combatientes, actualizándose dinámicamente con efectos de velocidad.
*   **Sistema de Posturas, Puntos de Combo y Ruptura de Partes.**
*   **El Arte de la Guerra (Estados Alterados):** Introducir la lógica para aplicar `Veneno` y `Parálisis`.
*   **La Bolsa del Alquimista (Menú de Objetos):** Permitir el uso de objetos consumibles desde un menú en combate.
*   **El Escudo del Provocador (Lógica de Taunt):** Implementar habilidades que fuercen al enemigo a atacar a un objetivo específico.
