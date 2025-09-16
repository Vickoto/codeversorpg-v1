# Manual de Conexiones del Codeverso

Arquitecto, este es el grimorio técnico. Detalla los pasos precisos que debes realizar en los servicios de terceros para dar vida a la Forja. Sigue estas instrucciones para enlazar nuestro nuevo proyecto a sus fuentes de poder externas.

## 1. Conexión a Firebase (Base de Datos y Autenticación)

Esta es la conexión más crítica. Es la que almacena a nuestros usuarios y su progreso.

### **Paso 1: Autorizar el Dominio de la Forja (SOLUCIÓN AL ERROR ACTUAL)**

El error `auth/configuration-not-found` ocurre porque Firebase no confía en el dominio desde el que intentamos iniciar sesión. Debes añadirlo a la lista de dominios autorizados.

1.  **Ve a la Consola de Firebase:** Abre tu proyecto de Firebase.
2.  **Sección de Autenticación:** En el menú de la izquierda, haz clic en **Authentication**.
3.  **Busca la Pestaña "Dominios autorizados":** En la parte superior de la sección de Authentication, verás una **barra de pestañas horizontal** (`Usuarios`, `Método de inicio de sesión`, `Plantillas`, etc.). **Desliza esta barra hacia la izquierda o derecha** hasta que encuentres y selecciones la pestaña **"Dominios autorizados"** (o "Authorized domains").
4.  **Añadir Dominio:** Haz clic en el botón **Add domain**.
5.  **Pega el Dominio:** Pega el siguiente dominio exactamente como está escrito:
    `6000-firebase-studio-1757960041350.cluster-thle3dudhffpwss7zs5hxaeu2o.cloudworkstations.dev`
6.  **Haz clic en "Add"**.

### **Paso 2: Habilitar el Proveedor de Google**

Una vez autorizado el dominio, asegúrate de que Google esté habilitado como método de inicio de sesión.

1.  Vuelve a la pestaña **"Método de inicio de sesión"** ("Sign-in method").
2.  En la lista de proveedores, busca **Google** y haz clic en él.
3.  Asegúrate de que el interruptor esté en la posición de **Habilitado (Enabled)**.
4.  Haz clic en **Guardar**.


---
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
