# Bitácora de la Forja

Este es nuestro registro de batalla contra los errores. Cada vez que superemos un desafío técnico o un bug, anotaremos aquí la lección aprendida para no repetir los mismos fallos.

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
