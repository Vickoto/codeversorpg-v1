# Manual de Conexiones del Codeverso

Arquitecto, este es el grimorio técnico. Detalla los pasos precisos que realizaste en los servicios de terceros para dar vida a la Forja. Sigue estas instrucciones para enlazar nuestro nuevo proyecto a sus fuentes de poder externas.

## 1. Conexión a Firebase (Base de Datos y Autenticación)

Esta es la conexión más crítica. Es la que almacena a nuestros usuarios y su progreso.

### Paso 1: Obtén la Configuración del Proyecto

1.  **Obtén la Configuración:** En tu proyecto de Firebase, ve a la "Configuración del proyecto" (el icono del engranaje en la esquina superior izquierda).
2.  **Crea una Aplicación Web:** En la pestaña "General", baja hasta "Tus apps". Si no tienes una, haz clic en "Añadir aplicación" y selecciona el icono web (`</>`). Dale un apodo (ej. "Codeverso Web App").
3.  **Copia el Objeto `firebaseConfig`:** Después de crear la app, Firebase te mostrará un objeto `firebaseConfig`. Cópialo. Este objeto es seguro para ser público, la seguridad se gestiona con las Reglas de Seguridad.
4.  **Actualiza el Código (Mi Parte):** Entrégame ese objeto y yo lo forjaré en `src/lib/firebase.ts`.

### Paso 2: Configura las Reglas de Seguridad de Firestore (¡CRÍTICO!)

Por defecto, tu base de datos está bloqueada. Debes darle permiso a los usuarios autenticados para que puedan guardar su progreso.

1.  **Ve a Firestore:** En la consola de Firebase, en el menú de la izquierda, selecciona **Firestore Database**.
2.  **Pestaña de Reglas:** En la parte superior, haz clic en la pestaña **Reglas**.
3.  **Reemplaza las Reglas:** Borra el contenido del editor y pega lo siguiente:
    ```rules
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        // Permite que cualquier usuario autenticado pueda leer y escribir
        // en cualquier parte de la base de datos.
        // Es una regla de inicio segura y funcional.
        match /{document=**} {
          allow read, write: if request.auth != null;
        }
      }
    }
    ```
4.  **Publica los Cambios:** Haz clic en el botón **Publicar**.

Sin este paso, la aplicación recibirá errores de `permission-denied` y no podrá guardar ni cargar los datos del personaje.

## 2. Conexión al Storage (Imágenes y Activos)

Esto es para los avatares, banners, y cualquier otra imagen que no sea parte del código.

1.  **Configura las URLs de Imágenes:** En nuestro archivo `next.config.ts`, debemos autorizar el dominio de nuestro proveedor de storage para que `next/image` pueda optimizar las imágenes. Si usamos Firebase Storage o Cloudflare R2 (como en el ciclo anterior), el proceso es el mismo:
    *   En `next.config.ts`, busca el objeto `images` y la sección `remotePatterns`.
    *   Añade un nuevo objeto al array que describa el hostname de tu bucket. Para R2, se veía así:
    ```javascript
    // En next.config.ts
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'pub-xxxxxxxx.r2.dev', // ¡Cámbialo por el hostname de tu bucket!
          port: '',
          pathname: '/**',
        },
        // ... otros patrones
      ],
    },
    ```

## 3. Sistema de Imágenes Placeholder (Picsum + AI Hint)

Este fue nuestro método para tener imágenes de prueba consistentes y preparadas para el futuro.

1.  **Usa Picsum:** Para cualquier imagen nueva, usa la URL `https://picsum.photos/seed/un-numero-aleatorio/ancho/alto`. Esto nos da placeholders consistentes basados en una semilla.
2.  **Añade el `data-ai-hint`:** A cada componente `<Image>` de Next.js que use una imagen de Picsum, añade el atributo `data-ai-hint="palabra1 palabra2"`. Esto nos permitirá en el futuro usar IA para reemplazar las imágenes placeholder con imágenes reales de Unsplash basadas en esas palabras clave.
3.  **Centraliza en JSON:** El paso crucial que descubrimos para mantener el orden fue usar `src/app/lib/placeholder-images.json`. Define todas las imágenes, sus semillas, dimensiones y hints en este archivo. Luego, importa este JSON en tus componentes para mantener una única fuente de verdad para todas las imágenes del proyecto.

Arquitecto, siguiendo estos pasos, conectarás la nueva Forja a las mismas fuentes de poder que nos permitieron funcionar. El código estará listo para recibir los datos del mundo exterior.
