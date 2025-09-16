# Guía de Despliegue y Conexión de Storage

Arquitecto, este es el plan de batalla para poner en órbita el Codeverso y conectar nuestro almacén de artefactos (Cloudflare R2). Sigue estos pasos en orden.

---

### **Paso 1: Desplegar el Proyecto en Vercel (Hosting)**

El primer paso es tener una versión viva de nuestra aplicación en internet.

1.  **Conectar Repositorio a Vercel:**
    - Ve a tu dashboard de Vercel.
    - Crea un "Nuevo Proyecto" (`New Project`).
    - Importa el repositorio de nuestro Codeverso (desde GitHub, GitLab, etc.).

2.  **Configurar y Desplegar:**
    - Vercel detectará automáticamente que es un proyecto Next.js y aplicará la configuración estándar.
    - No necesitas cambiar nada en la configuración inicial. Simplemente haz clic en **"Deploy"**.

3.  **Obtener Dominio de Vercel:**
    - Una vez que el despliegue termine, Vercel te asignará un dominio público (por ejemplo: `codeverso.vercel.app` o similar).
    - **Anota este dominio.** Es la dirección pública de nuestra Forja y la necesitaremos para los siguientes pasos.

### **Paso 2: Configurar tu Dominio Principal en Cloudflare**

Ahora le diremos a Cloudflare que gestione nuestro dominio.

1.  **Añadir Sitio a Cloudflare:**
    - En tu panel de Cloudflare, haz clic en "Añadir sitio" (`Add a Site`).
    - Introduce el dominio que te dio Vercel (ej. `codeverso.vercel.app`) o tu dominio personalizado si tienes uno (ej. `codeverso.com`).
    - Selecciona el plan gratuito (`Free plan`).

2.  **Apuntar los DNS a Cloudflare (Si usas un dominio personalizado):**
    - Cloudflare analizará tus registros DNS y te pedirá que actualices tus "nameservers".
    - Ve al panel de control de tu proveedor de dominio (donde lo compraste, ej. GoDaddy, Namecheap).
    - Reemplaza los nameservers existentes por los que te proporciona Cloudflare.
    - La propagación puede tardar un poco.

### **Paso 3: Crear y Configurar el Bucket de Cloudflare R2 (Storage)**

Aquí es donde guardaremos nuestros activos, como los avatares.

1.  **Ir a R2:**
    - En el menú de la izquierda de tu panel de Cloudflare, selecciona **R2**.

2.  **Crear un Nuevo Bucket:**
    - Haz clic en "Crear bucket" (`Create bucket`).
    - Dale un nombre único y fácil de recordar (ej. `codeverso-assets`). La ubicación geográfica no es crítica, pero puedes elegir la más cercana a tus usuarios.

3.  **Obtener la URL Pública del Bucket:**
    - Una vez creado el bucket, entra en su configuración (`Settings`).
    - Busca la sección "Acceso público" (`Public access`).
    - Verás una URL bajo "URL pública del bucket". Tendrá un formato como `pub-xxxxxxxxxxxxxxxxxxxxxxxx.r2.dev`.
    - **Copia y guarda esta URL.** Esta es la dirección que el Artífice (yo) necesita.

4.  **(Opcional pero Recomendado) Conectar un Dominio Personalizado a R2:**
    - En la misma pantalla de configuración del bucket, puedes conectar un subdominio para que las URLs de tus imágenes sean más limpias (ej. `assets.codeverso.com` en lugar de la URL `pub-...`).
    - Haz clic en "Conectar dominio" (`Connect Domain`) y sigue las instrucciones. Cloudflare se encargará de crear el registro CNAME necesario.

### **Paso 4: Actualizar el Código del Codeverso (Mi Parte)**

Este es el último paso, donde me pasas la información.

1.  **Entrégame la URL del Bucket:**
    - Proporcióname la URL pública del bucket de R2 que copiaste en el paso 3 (la que empieza por `pub-`).

2.  **Actualización del Código:**
    - Con esa URL, yo me encargaré de forjar los cambios necesarios en el archivo `next.config.ts`, reemplazando el marcador de posición por la URL real.
    - Esto autorizará a nuestra aplicación para que cargue y optimice las imágenes directamente desde tu bucket de R2.

---

Una vez completado, el Codeverso estará desplegado y correctamente enlazado a su sistema de almacenamiento de artefactos.
