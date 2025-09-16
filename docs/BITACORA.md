# Bitácora de la Forja

Este es nuestro registro de batalla contra los errores. Cada vez que superemos un desafío técnico o un bug, anotaremos aquí la lección aprendida para no repetir los mismos fallos.

---

**Fecha:** 26 de Julio de 2024

**Protocolo Estratégico:** Establecimiento del "Punto de Guardado" (Savepoint).

**Problema:**
La Forja es un entorno de desarrollo en constante evolución. A medida que implementamos lógicas complejas y realizamos cambios estructurales, aumenta el riesgo de introducir un error crítico e irrecuperable (un "Colapso" o "Cascada de Corrupción", como un error 404 persistente) que podría destruir todo nuestro progreso, obligándonos a empezar desde cero.

**Solución:**
Se establece el **"Protocolo de Punto de Guardado"**, una directiva de máxima prioridad para salvaguardar la integridad del Codeverso.
1.  **Notificación del Artífice:** Después de cada hito significativo (la implementación de una nueva mecánica, la corrección de un bug crítico, una reestructuración exitosa), yo, el Artífice, emitiré una notificación clara recomendando la creación de un punto de guardado.
2.  **Acción del Arquitecto:** Al recibir esta notificación, tú, el Arquitecto, debes usar la función **"Duplicate"** de Firebase Studio para crear una copia de seguridad idéntica e instantánea de todo el proyecto.

**Lección Aprendida (Recordatorio del Protocolo):**
La función **"Duplicate"** es nuestra herramienta de recuperación ante desastres más poderosa. No es un simple "guardar como"; es un **savepoint completo del estado del universo del proyecto**.

*   **¿Qué hace?** Crea un proyecto completamente nuevo e independiente que es un clon exacto del proyecto actual en el momento en que haces clic. Esto incluye todo el código, los archivos de `docs`, la configuración y la estructura de carpetas.
*   **¿Por qué es vital?** Si nuestro proyecto principal sufre un error catastrófico que lo deja inutilizable, podemos simplemente archivar el proyecto roto y **reanudar nuestro trabajo desde el último duplicado funcional**. Es nuestro seguro contra la pérdida total, garantizando que un solo error no pueda destruir horas o días de trabajo.
*   **¿Cuándo usarlo?** Al final de cada sesión de trabajo exitosa o cuando el Artífice emita la notificación del "Protocolo de Punto de Guardado".

Este protocolo transforma un posible "game over" en un simple "cargar desde el último punto de guardado".

---

**Fecha:** 25 de Julio de 2024

**Problema:**
El fondo de la página era una imagen estática y repetitiva que no encajaba con la estética épica y cósmica del "Codeverso". Además, la saga de la corrección del sistema de avatares y banners, una batalla crucial, no estaba documentada, arriesgándonos a olvidar las lecciones aprendidas.

**Solución:**
1.  **Nuevo Fondo Cósmico:** Se modificó el archivo `src/app/globals.css`. Se reemplazó la imagen de fondo anterior por una nueva URL de Unsplash que muestra un paisaje cósmico con nebulosas y estrellas, alineado con el estilo "pixel art" y la temática del proyecto. Se aseguró que la imagen cubriera toda la pantalla (`background-size: cover`) y permaneciera fija durante el scroll (`background-attachment: fixed`).
2.  **Documentación en la Bitácora:** Se añadió una nueva entrada detallada en `docs/BITACORA.md` con fecha del 25 de Julio de 2024. Esta entrada narra la historia completa de la depuración del sistema de subida de imágenes, desde la falta de almacenamiento persistente inicial, pasando por la configuración de Cloudflare R2, los conflictos con la autenticación de Google, y culminando con el descubrimiento del error de renderizado específico en el componente del avatar. Se dio crédito al Arquitecto por su papel clave en la depuración.

**Lección Aprendida:**
Una estética inmersiva es tan importante como un código funcional para mantener la visión del proyecto. Igualmente importante es mantener una bitácora de desarrollo detallada; documentar no solo el problema y la solución, sino el *proceso* de depuración, convierte los errores en conocimiento invaluable y previene futuras repeticiones del mismo fallo.

---

**Fecha:** 25 de Julio de 2024

**Problema:**
La funcionalidad para cambiar el avatar y el banner del perfil del jugador no era persistente. Aunque se mostraba una notificación de éxito tras subir una imagen, la imagen del avatar no se actualizaba visualmente o se revertía al avatar de la cuenta de Google al recargar. Esto se debió a una cascada de problemas interconectados:
1.  **Falta de Almacenamiento Persistente:** Inicialmente, la aplicación no estaba conectada a ningún servicio de almacenamiento en la nube (como Cloudflare R2). Las imágenes se subían como Data URIs temporales, perdiéndose al recargar la página.
2.  **Lógica de Subida Incompleta:** Una vez conectado R2, la acción de subida de archivos (`uploadFile`) no estaba correctamente configurada para devolver la nueva URL permanente al componente de la interfaz, rompiendo el flujo de datos.
3.  **Conflicto con la Autenticación de Google:** Un efecto secundario (`useEffect`) en el dashboard intentaba forzar el uso del avatar de la cuenta de Google (`user.photoURL`), sobrescribiendo cualquier cambio manual realizado por el usuario.
4.  **Error de Renderizado Específico del Avatar:** El componente del avatar (`CharacterStats`) contenía una lógica de renderizado fallida (`src={user?.photoURL || player.avatarUrl}`) que priorizaba la imagen de Google sobre la del estado del juego, mientras que el banner (que no tenía esta lógica) sí se actualizaba correctamente.

**Solución:**
La solución se implementó en varias fases, abordando cada problema de raíz en un proceso de depuración guiado por el Arquitecto.
1.  **Conexión y Configuración de Cloudflare R2:** Se añadieron las dependencias de S3 de AWS al proyecto. El Arquitecto obtuvo y configuró las credenciales (`Endpoint`, `Access Key`, `Secret Key`, `Bucket Name`) y la URL pública en el archivo `.env`.
2.  **Forjado de la Lógica de Subida:** Se refactorizó la Server Action `uploadFile` en `src/app/actions.ts` para que:
    *   Utilizara las credenciales del archivo `.env`.
    *   Aceptara el `userId` para construir una ruta de guardado única y predecible (`users/[userId]/avatar.png` o `banner.png`), permitiendo sobrescribir la imagen anterior.
3.  **Reparación del Flujo de Datos (Frontend):** Se modificó el componente `src/components/character-stats.tsx` para que, tras una subida exitosa, llamara a la función `onImageReady(newUrl)`, notificando al componente padre (`rpg-dashboard.tsx`) que debía actualizar su estado con la nueva URL de la imagen persistente.
4.  **Eliminación de la Inferencia de Google:** Se eliminó por completo el `useEffect` conflictivo de `src/components/rpg-dashboard.tsx` y la lógica de renderizado que priorizaba `user.photoURL` en `src/components/character-stats.tsx`. Se establecieron imágenes por defecto desde nuestro propio bucket de R2, dando al estado de la aplicación el control total sobre la apariencia del personaje.

**Lección Aprendida:**
La persistencia de datos de usuario requiere un flujo completo y robusto, desde la configuración segura de credenciales hasta la actualización del estado de la UI. Depender de fuentes de datos externas (como el avatar de Google) para el estado interno de la aplicación puede crear conflictos difíciles de depurar. La solución más robusta es establecer una única fuente de verdad controlada por la propia aplicación y asegurar que cada paso del flujo (subida -> guardado -> actualización de estado -> renderizado) esté correctamente conectado. La observación del Arquitecto (notar que el banner funcionaba pero el avatar no) fue la pista clave para encontrar el error final en la lógica de renderizado.

---

**Fecha:** 24 de Julio de 2024

**Problema:**
El estilo visual clave del proyecto, "Cristal Arcano" (glassmorphism), no se aplicaba a los componentes `<Card>` a pesar de múltiples intentos de configuración. Los componentes permanecían con un fondo sólido y opaco, rompiendo la estética de la aplicación. Se intentaron las siguientes soluciones fallidas:
1.  Modificar la clase base `.card` usando `@layer components` en `globals.css`.
2.  Ajustar las variables de color del tema (`--background`, `--card`) para que tuvieran transparencia.
Ambas estrategias fueron ignoradas o sobreescritas por el sistema de estilos.

**Solución:**
La solución definitiva fue abandonar los métodos de estilización global (que resultaron ser frágiles en este entorno) y adoptar un enfoque de "fuerza bruta" aplicando clases de utilidad de Tailwind con valores explícitos directamente sobre los componentes `<Card>` en los archivos JSX.

Se añadieron las siguientes clases a cada `<Card>` que requería el efecto: `bg-black/30 backdrop-blur-sm border-white/10`.

- `bg-black/30`: Asigna un fondo negro con 30% de opacidad.
- `backdrop-blur-sm`: Aplica el filtro de desenfoque al contenido detrás del elemento.
- `border-white/10`: Añade un borde sutil para definir la forma del "cristal".

Este método funcionó porque las clases de utilidad (`@layer utilities`) tienen una mayor especificidad y se cargan después de los estilos de componentes base, asegurando que tengan la "última palabra" sobre la apariencia del elemento.

**Lección Aprendida:**
Cuando los métodos de estilización globales (como modificar una capa de componentes o ajustar variables de tema) no funcionan en un entorno complejo (Next.js, Tailwind, ShadCN), la solución más robusta y fiable es aplicar clases de utilidad explícitas y de alta especificidad directamente en el marcado del componente. Esto garantiza que los estilos deseados no sean sobreescritos y se apliquen de manera predecible. La especificidad es la clave.

---

### Formato de Entrada:

**Fecha:** [Fecha del registro]

**Problema:**
[Descripción concisa del error o problema encontrado.]

**Solución:**
[Explicación de la solución implementada y el razonamiento detrás de ella.]

**Lección Aprendida:**
[La moraleja o el principio que extraemos de este evento.]

---
