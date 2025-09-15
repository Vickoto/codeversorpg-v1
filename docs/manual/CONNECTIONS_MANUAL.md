# Manual de Conexiones del Codeverso

Arquitecto, este es el grimorio técnico. Detalla los pasos precisos que realizaste en los servicios de terceros para dar vida a la Forja. Sigue estas instrucciones para enlazar nuestro nuevo proyecto a sus fuentes de poder externas.

## 1. Conexión a Firebase (Base de Datos y Autenticación)

Esta es la conexión más crítica. Es la que almacena a nuestros usuarios y su progreso.

1.  **Obtén la Configuración:** En tu proyecto de Firebase, ve a la "Configuración del proyecto" (el icono del engranaje en la esquina superior izquierda).
2.  **Crea una Aplicación Web:** En la pestaña "General", baja hasta "Tus apps". Si no tienes una, haz clic en "Añadir aplicación" y selecciona el icono web (`</>`). Dale un apodo (ej. "Codeverso Web App").
3.  **Copia el Objeto `firebaseConfig`:** Después de crear la app, Firebase te mostrará un objeto `firebaseConfig`. Cópialo. Este objeto es seguro para ser público, la seguridad se gestiona con las Reglas de Seguridad.
4.  **Crea el Archivo de Inicialización:** Crea el archivo `src/lib/firebase.ts` en nuestro proyecto.
5.  **Pega la Configuración y Exporta:** Pega el objeto `firebaseConfig` en el archivo y exporta las instancias de los servicios que necesitamos (Auth para la autenticación, Firestore para la base de datos). El archivo debe verse así:

    ```typescript
    // En src/lib/firebase.ts
    import { initializeApp } from "firebase/app";
    import { getAuth } from "firebase/auth";
    import { getFirestore } from "firebase/firestore";

    const firebaseConfig = {
      apiKey: "TU_API_KEY_AQUI",
      authDomain: "TU_AUTH_DOMAIN_AQUI",
      projectId: "TU_PROJECT_ID_AQUI",
      storageBucket: "TU_STORAGE_BUCKET_AQUI",
      messagingSenderId: "TU_MESSAGING_SENDER_ID_AQUI",
      appId: "TU_APP_ID_AQUI"
    };

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);

    export { app, auth, db };
    ```
6.  **Configura las Reglas de Seguridad:** Este es un paso crucial que debes hacer en la consola de Firebase. Ve a la sección de **Firestore Database -> Reglas**. Configúralas para permitir la lectura y escritura solo a usuarios autenticados. Una regla de inicio segura podría ser: `allow read, write: if request.auth != null;`.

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
