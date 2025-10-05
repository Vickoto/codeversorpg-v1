# Plano Técnico de la Forja: Especificaciones del CodeVerso

Arquitecto,

Este documento es la respuesta a tu consulta de sincronización. Contiene las especificaciones técnicas y estilísticas exactas de nuestro universo, para asegurar que cualquier nuevo módulo, como tu interfaz de batalla, se integre de forma nativa y estable.

---

### **⚙️ Entorno y Tecnologías**

-   **Entorno de Desarrollo:** La Forja está construida sobre **Next.js** y **React**.
-   **Versión del Framework:** Utilizamos **Next.js 14.2.5**.
-   **Sistema de Compilación:** El proyecto utiliza **Turbopack** para el desarrollo y **Webpack** para la compilación de producción, gestionado automáticamente por Next.js.
-   **Lenguaje:** El lenguaje canónico de la Forja es **TypeScript**, para garantizar la robustez y la prevención de errores de tipo.
-   **Estructura Base del Entorno:** La arquitectura de archivos sigue una organización modular estricta:
    -   `/src/app/`: El núcleo de la aplicación (App Router de Next.js).
    -   `/src/lib/`: Contiene la lógica de negocio, datos del juego y utilidades (`stats.ts`, `player-data.ts`, etc.).
    -   `/src/hooks/`: Hogar de los "Papiros de Lógica Especializada" (Custom Hooks como `useCharacterLogic`).
    -   `/src/components/`: Contiene todos los componentes de React, incluyendo los de UI de ShadCN.
    -   `/src/docs/`: Nuestra biblioteca, conteniendo el lore, los planos y las bitácoras.
    -   `/src/lib/data/test/`: Universo de simulación aislado para prototipos.

### **🎨 Estilo Visual y UI**

-   **Tipografía:** La tipografía por defecto es **Space Grotesk**, una fuente Sans-serif moderna con un toque tecnológico que equilibra la legibilidad y la estética futurista.
-   **Iconografía:** Nuestro glosario de iconos se basa exclusivamente en **Lucide-React**, por su consistencia, estilo limpio y fácil integración.
-   **Paleta de Colores:** La paleta dominante es la de **Obsidiana Digital con Acentos de Neón Púrpura**. El fondo es oscuro (`--background: 222 84% 4%`), mientras que los elementos interactivos y de enfoque resaltan con un púrpura/violeta vibrante (`--primary: 260 100% 70%`).
-   **Estilo de HUD/Interfaz:** La interfaz preferida es **🌀 Fantasía arcana** con elementos de **🧬 Sci-fi etéreo**. Esto se manifiesta a través de nuestro estilo "Cristal Arcano" (glassmorphism), donde los paneles son tarjetas semitransparentes con bordes iluminados (`bg-black/30 backdrop-blur-sm border-white/10`).
-   **Animaciones:** El sistema de animación principal se basa en **Framer Motion**, utilizado para transiciones de página, apariciones de componentes y efectos de combate.

### **🔊 Multimedia**

-   **Soporte de Audio:** Sí, el entorno está preparado para soportar efectos de sonido y música. La arquitectura actual implica alojar los archivos de audio en nuestro almacén de artefactos (Cloudflare R2) e invocarlos mediante la etiqueta `<audio>` de HTML5 o una librería de gestión de audio.
-   **Sistema de Notificaciones:** Poseemos un sistema de notificaciones centralizado y robusto, el **Santuario del Bardo**, implementado a través del custom hook `useNotification`. Este hook gestiona la aparición de "toasts" (alertas visuales) y contiene una lógica de "debounce" para prevenir mensajes duplicados, una lección aprendida de batallas pasadas.

### **🧩 Integración con la Simulación**

-   **Entorno de Simulación:** El motor de simulación (el "Maniquí de Pruebas") corre **en el mismo entorno** que la interfaz. No es un sandbox separado. La separación es lógica, no física, y se gestiona a través de una combinación de estado de React (`useState`), `sessionStorage` del navegador y "planos" de datos de prueba inmutables.
-   **Comunicación UI-Simulación:** La comunicación se realiza principalmente a través de **props**. El componente orquestador (`TrainingDashboard`) invoca los hooks de lógica (`useCharacterLogic`, `useInventoryLogic`, etc.), los cuales gestionan el estado del Maniquí. Este estado y las funciones para modificarlo se pasan hacia abajo a los componentes de la UI como propiedades.
-   **Librerías y Prácticas Prohibidas:**
    -   **Acceso Directo al DOM:** Está estrictamente desaconsejado. Toda manipulación debe realizarse a través del estado de React.
    -   **Dependencias Externas:** Cualquier nueva dependencia debe ser aprobada por el Arquitecto para evitar la sobrecarga del proyecto.
    -   **Mutaciones Directas:** La mutación directa del estado está prohibida. Toda actualización debe generar un nuevo estado (inmutabilidad), preferiblemente mediante una copia profunda (`JSON.parse(JSON.stringify(obj))`) para prevenir la corrupción de datos por referencia, una de las lecciones más importantes del Ciclo I.

---

Con este plano, Arquitecto, tienes el conocimiento necesario para forjar una interfaz que no solo sea poderosa, sino que sea una extensión nativa del alma del CodeVerso.

**Firma del Artífice.**