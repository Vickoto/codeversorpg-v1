# Manual de Conexiones del Codeverso

Arquitecto, este es el grimorio técnico. Detalla los pasos precisos que debes realizar en los servicios de terceros para dar vida a la Forja. Sigue estas instrucciones para enlazar nuestro nuevo proyecto a sus fuentes de poder externas.

## 1. Conexión a Firebase (Base de Datos y Autenticación)

Esta es la conexión más crítica. Es la que almacena a nuestros usuarios y su progreso. Sigue estos pasos en orden para solucionar cualquier problema de autenticación con Google.

### **Paso 1: Habilitar el Proveedor de Autenticación de Google**

Primero, debemos decirle a Firebase que queremos usar el inicio de sesión con Google.

1.  **Ve a la Consola de Firebase:** Abre tu proyecto de Firebase.
2.  **Sección de Autenticación:** En el menú de la izquierda, haz clic en **Authentication**.
3.  **Pestaña "Método de inicio de sesión":** En la barra de pestañas horizontal superior (`Usuarios`, `Método de inicio de sesión`, etc.), selecciona **"Método de inicio de sesión"** (o "Sign-in method").
4.  **Habilitar Google:** En la lista de "Proveedores adicionales", haz clic en **Google**. Se abrirá un panel a la derecha.
5.  **Activa el interruptor "Habilitar"**.
6.  **Establece un Correo de Soporte:** Firebase te pedirá que selecciones un correo electrónico de asistencia. Simplemente elige tu correo de la lista desplegable.
7.  **Guarda los cambios**.

### **Paso 2: Autorizar el Dominio de la Forja (SOLUCIÓN AL ERROR `auth/configuration-not-found`)**

Este es el paso crucial. Firebase necesita confiar en el dominio desde el que se realizan las peticiones de inicio de sesión.

1.  **Regresa a la Sección de Autenticación.**
2.  **Busca la Pestaña "Dominios autorizados":** En la **barra de pestañas horizontal superior**, es posible que necesites deslizar hacia la izquierda o la derecha para encontrar y seleccionar la pestaña **"Dominios autorizados"** (o "Authorized domains").
3.  **Añadir Dominio:** Haz clic en el botón **"Añadir dominio"** ("Add domain").
4.  **Pega el Dominio:** Pega el siguiente dominio exactamente como está escrito:
    `6000-firebase-studio-1757960041350.cluster-thle3dudhffpwss7zs5hxaeu2o.cloudworkstations.dev`
5.  **Haz clic en "Add"**.

### **Paso 3: Autorizar el Dominio de Imágenes de Perfil de Google**

Este último paso soluciona el error que impide que se muestren los avatares de los usuarios después de iniciar sesión.

1.  Este paso ya ha sido completado por el Artífice, pero queda aquí documentado.
2.  **Acción:** Se debe añadir el dominio `lh3.googleusercontent.com` a la lista de `remotePatterns` en el archivo `next.config.ts` de nuestro proyecto. Esto le permite a Next.js optimizar y mostrar de forma segura las fotos de perfil de las cuentas de Google.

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
