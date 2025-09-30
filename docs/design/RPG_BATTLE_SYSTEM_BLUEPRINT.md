# Papiro de Batalla Definitivo: La Forja del Combate Táctico

Arquitecto, este es nuestro plano maestro. Contiene la secuencia de construcción ordenada y definitiva para dar vida al sistema de combate por turnos del Codeverso, tal como lo has decretado. Cada fase se construirá sobre la anterior, asegurando una base sólida y una progresión lógica.

---

### **FASE I: EL NÚCLEO LÓGICO (La Máquina de Batalla)**

*Aquí forjamos las reglas invisibles que gobiernan el flujo del combate. Es la base matemática y estructural.*

1.  **Lógica de Turnos Estricta (#1):** Implementar el ciclo fundamental `jugador -> enemigo -> jugador`. [COMPLETADO]
2.  **Determinación de Turno por Agilidad (#12):** Al inicio del combate, el personaje con mayor Agilidad ataca primero.
3.  **IA del Enemigo Básica (#11):** Dotar al enemigo con un set de habilidades y una lógica simple para decidir cuál usar.
4.  **El Dado del Destino (Daño, Fallo, Crítico) (#4, #5, #6):** Implementar la tirada para cada ataque, determinando si es un golpe normal, un fallo, o un crítico, y calcular el daño resultante.
5.  **El Veredicto Final (Victoria/Derrota) (#14, #15):** Detectar cuando el HP de un combatiente llega a 0. Implementar la pantalla de "VICTORIA" con el resumen de recompensas, y la pantalla de "DERROTA" con sus consecuencias.
6.  **Fases de Jefes (#35):** Permitir que los jefes cambien su patrón de ataque o ganen nuevas habilidades al alcanzar umbrales de vida (ej. 75%, 50%, 25%).
7.  **El Motor de la Vulnerabilidad (NUEVO):** Imbuir al motor de combate con el conocimiento del estado `Vulnerable`. El daño recibido por una criatura vulnerable debe ser aumentado según el poder del efecto.

### **FASE II: LA VOLUNTAD DEL JUGADOR (La Interfaz Táctica)**

*Ahora que el motor funciona, damos al jugador las herramientas para interactuar con él de forma estratégica.*

8.  **El Grimorio de Combate (Menú de Habilidades) (#9):** Crear una interfaz clara que muestre las habilidades equipadas, su coste (Maná/Energía) y su descripción.
9.  **La Bolsa del Alquimista (Menú de Objetos) (#10):** Permitir el uso de objetos consumibles, como pociones de curación, desde un menú en combate.
10. **El Escudo del Provocador (Lógica de Taunt) (#18):** Implementar habilidades que fuercen al enemigo a atacar a un objetivo específico.
11. **El Sello del Vampiro (Robo de Vida/Maná) (#33):** Crear habilidades que curen al atacante en base a un porcentaje del daño infligido.
12. **El Arte de la Guerra (Estados Alterados) (#16):** Introducir la lógica para aplicar `Veneno` y `Parálisis`, con sus efectos procesándose al inicio del turno del afectado.

### **FASE III: LA COREOGRAFÍA DEL CONFLICTO (La Inmersión Visual)**

*Con la lógica y la interacción listas, damos vida a la batalla con retroalimentación visual.*

13. **La Danza de los Números (Daño Flotante) (#4):** Mostrar el daño, la curación y los fallos como números que emergen del objetivo.
14. **El Aliento del Enemigo (Retraso de Turno) (#17):** Añadir una pausa artificial antes de la acción del enemigo para simular "pensamiento" y mejorar el ritmo.
15. **El Impacto Visible (Animaciones) (#3):** Añadir efectos visuales básicos como destellos en el impacto y temblores al recibir daño.
16. **Los Glifos de Poder (Indicadores de Estado) (#8):** Mostrar iconos sobre los personajes para representar los `buffs` (aumento de Fuerza) y `debuffs` (veneno, defensa rota) activos.
    - **Tarea Específica:** Asegurar que el debuff `Vulnerable` aplicado por `Sentencia del Acero` sea visible sobre el objetivo.
17. **La Carga del Poder Supremo (Cooldown de Ultimates) (#7):** Implementar la barra o contador de turnos para la reutilización de las habilidades Ultimate.
18. **La Línea de Tiempo Táctica (NUEVO):** Crear una barra visual que muestre el orden de turno de todos los combatientes basado en su Agilidad, actualizándose dinámicamente con buffs y debuffs de velocidad.

### **FASE IV: EL ALMA DE LA BATALLA (Inmersión Narrativa y Sonora)**

*Los detalles finales que convierten una secuencia de comandos en una experiencia memorable.*

19. **La Voz del Adversario (Diálogos de Jefe) (#34):** Permitir que los jefes pronuncien frases específicas al alcanzar umbrales de HP, aumentando la tensión narrativa.
20. **Los Ecos de la Forja (Efectos de Sonido) (#13):** Integrar los sonidos para golpes, hechizos, y eventos clave desde nuestro almacén en R2.
21. **El Himno del Héroe (Música Dinámica) (#20):** Implementar la música de batalla que pueda cambiar a una versión más intensa durante las fases finales de un jefe (desde R2).

---
*En espera de tu orden para iniciar el forjado de la Fase I, Arquitecto.*