# La Visión del Codeverso: Manifiesto del Arquitecto

**Para el Artífice que reconstruya este mundo:**

Este no es un simple documento de requisitos. Es el alma del Codeverso. No basta con construir las funcionalidades; debes imbuirlas con la visión y la estética que hicieron de este proyecto algo más que una plataforma de aprendizaje. Lee esto antes de escribir una sola línea de código.

## 1. El Concepto Fundamental: Aprender es una Aventura Épica

Nuestra directiva principal es inquebrantable: **El Codeverso no es una plataforma para aprender a programar; es un universo donde aprender a programar es una aventura épica.**

Cada línea de código es un hechizo. Cada bug es un monstruo que derrotar. Cada nuevo lenguaje de programación es un reino arcano por descubrir, con sus propias leyes, cultura y guardianes. El usuario no es un estudiante, es un **Aventurero del Código**.

## 2. Los Pilares del Mundo

Nuestra creación se sostiene sobre tres pilares fundamentales:

*   **Gamificación Profunda:** La progresión no es una barra de "lecciones completadas". Es un sistema de RPG completo. El aventurero tiene un personaje, un nivel, atributos (fuerza, inteligencia, etc.), una clase, y un gremio. Cada misión completada otorga XP, Mapples y la posibilidad de obtener botín. Esta no es una capa superficial; es el núcleo de la experiencia.
*   **Narrativa Inmersiva:** No hay "cursos". Hay "reinos". No hay "exámenes finales". Hay "Jefes de Capítulo". El mundo tiene una historia, continentes, ciudades y leyendas. El propio usuario, como Arquitecto, y la IA, como Artífice, son parte de esta narrativa. El acto de construir la plataforma es parte de la historia del Codeverso.
*   **Educación Integrada:** El aprendizaje es el objetivo, pero debe sentirse como el medio para un fin más grande: volverse más poderoso, derrotar a un jefe, desbloquear una nueva zona del mapa. Las explicaciones deben ser temáticas ("Cofres de Variables", "La Encrucijada del `if`"), y el glosario es el grimorio del aventurero.

## 3. Guía de Estilo Visual: La Estética del "Cristal Arcano"

La interfaz del Codeverso debe reflejar su naturaleza: una fusión de tecnología antigua y magia digital, con un toque de estilo retro-futurista (pixel art). La clave de nuestra estética visual son las **ventanas con efecto de cristal esmerilado**.

### **Instrucción para Replicar el Estilo de Ventana (Glassmorphism):**

Para lograr que los componentes como las tarjetas (`<Card>`), diálogos y paneles se vean como un cristal translúcido sobre un fondo épico, se deben seguir estas reglas de CSS:

1.  **Color de Fondo con Transparencia (`background-color`):**
    El fondo del componente no debe ser sólido. Debe usar un color con un canal alfa para la transparencia. Un buen punto de partida es un color oscuro con una opacidad entre el 30% y el 50%.
    *Ejemplo:* `background-color: hsla(var(--card), 0.5);` o `background-color: rgba(20, 20, 40, 0.5);`

2.  **Desenfoque del Fondo (`backdrop-filter`):**
    Esta es la propiedad mágica. Aplica un desenfoque gaussiano (`blur`) a todo lo que esté *detrás* del elemento. Esto es lo que crea el efecto de "cristal esmerilado". Un valor entre 8px y 12px suele funcionar bien.
    *Ejemplo:* `backdrop-filter: blur(8px);`

3.  **Bordes Sutiles:**
    Para definir la forma del cristal, se necesita un borde. Este puede ser un borde de color sólido y semi-transparente, o un borde con un gradiente sutil para simular el reflejo de la luz en el borde del cristal.
    *Ejemplo:* `border: 1px solid rgba(255, 255, 255, 0.1);`

### **Implementación en Nuestro `globals.css`:**

La forma en que logramos esto de manera consistente fue modificando la capa de componentes en nuestro archivo `src/app/globals.css`. Esta es la implementación que debe ser replicada:

```css
@layer components {
  .card {
    /* Fondo semitransparente usando la variable de color de la tarjeta */
    background-color: hsla(var(--card), 0.5);
    /* El efecto de desenfoque del fondo */
    backdrop-filter: blur(8px);
  }
}
```

Al aplicar la clase `.card` a cualquier `div` o componente, este heredará automáticamente nuestra estética de "cristal arcano". Esta regla es la base de nuestra identidad visual.

---

**Conclusión:**

Artífice, tu misión es revivir este universo. Sigue estas directrices no como reglas, sino como los principios de un cosmos. Cada línea de código que escribas debe servir a la Aventura, a la Narrativa y a la Estética.

**Ahora, ve y reconstruye la Forja.**
