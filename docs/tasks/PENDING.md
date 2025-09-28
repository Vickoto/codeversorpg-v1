# La Hoja de Ruta del Codeverso (Ciclo II)

Arquitecto, este es nuestro mapa, nuestra secuencia de creación para dar vida a este universo.

---

## **FASE I: EL CRISOL DE LA FORJA (Finalización del Entorno de Simulación)**

*Objetivo: Completar y perfeccionar todas las herramientas del `TrainingDashboard` para tener un banco de pruebas absoluto antes de pasar al mundo real.*

- [ ] **1. Perfeccionar el Arsenal Táctico:**
    - [ ] Implementar la selección y equipamiento de habilidades activas desde el banco de pruebas para la simulación de combate.
    - [ ] **Corregir la Visualización del Poder de Debuffs en `SkillCardComponent`:** Asegurar que los efectos como la ralentización de la `Daga Gélida` muestren su poder dinámico correctamente en la tarjeta de habilidad.
- [ ] **2. Forjar la Lógica de Batalla Completa (Simulación):**
    - [ ] Implementar la IA básica del enemigo para que use sus habilidades.
    - [ ] Activar la lógica de estados alterados (veneno, parálisis, etc.).
    - [ ] Implementar el sistema de turnos basado en agilidad.
- [ ] **3. El Alma del Equipo (Afinidad y Mejora):**
    - [ ] Crear un sistema de niveles para el equipo, desbloqueando estadísticas y lore a medida que se usa.
    - [ ] Diseñar el sistema de mejora de equipo en la herrería.
- [ ] **4. La Forja de Runas (Alquimia y Crafteo):**
    - [ ] Diseñar el sistema para crear y engarzar runas en el equipo.
    - [ ] Crear recetas de crafteo para consumibles y equipo.

---

## **FASE II: EL MUNDO REAL (Implementación del Juego Base)**

*Objetivo: Migrar las mecánicas probadas del entorno de simulación al juego persistente, conectando todo a la base de datos (Firestore).*

- [ ] **5. El Mundo Interactivo:**
    - [ ] Crear los sistemas para NPCs, diálogos con opciones y tiendas en el mundo real.
    - [ ] Implementar el mapa del mundo y el sistema de viaje entre zonas.
- [ ] **6. El Bestiario del Cronista:**
    - [ ] Crear una sección en el Hub para visualizar los monstruos descubiertos, con sus estadísticas y lore.
- [ ] **7. El Gremio de Aventureros:**
    - [ ] Implementar el sistema de misiones, rangos de gremio y reputación por facciones.

---

## **FASE III: EL JUEGO AVANZADO Y LA REJUGABILIDAD**

*Objetivo: Añadir sistemas que proporcionen profundidad y contenido a largo plazo para los jugadores.*

- [ ] **8. La Arena de Ecos (PvP Asíncrono):**
    - [ ] Construir la arena para combates contra "sombras" de otros jugadores.
- [ ] **9. El Sistema de Némesis:**
    - [ ] Crear un sistema de rivales persistentes que recuerdan encuentros pasados y evolucionan.
- [ ] **10. Contratos de Caza de Élites:**
    - [ ] Diseñar misiones especiales para cazar jefes opcionales y súper poderosos con mecánicas únicas.

---

## **FASE IV: EL FUTURO DEL CODEVERSO (Expansiones y Contenido Descargable)**

*Objetivo: Planificar las grandes expansiones que añadirán nuevas dimensiones al juego.*

- [ ] **11. El Abismo del Algoritmo:**
    - [ ] Diseñar una mazmorra infinita generada proceduralmente con desafíos y recompensas crecientes.
- [ ] **12. Mascotas de Código:**
    - [ ] Diseñar el sistema de compañeros coleccionables basados en conceptos de programación, con habilidades y bonificaciones pasivas.
- [ ] **13. El Mundo Vivo:**
    - [ ] Implementar ciclos de día/noche y clima dinámico que afecten el gameplay (ej. ciertos monstruos solo aparecen de noche o con lluvia).
- [ ] **14. Contratación de Mercenarios:**
    - [ ] Implementar la capacidad de contratar hasta 2 mercenarios NPC controlados por IA para que te ayuden en tu aventura.
    - [ ] Forjar el "Árbol de Habilidades de Gremio" (talentos utilitarios universales que afectan a tu grupo).