# Guía de Despliegue y Conexión de Storage

Arquitecto, este es el plan de batalla para poner en órbita el Codeverso desde cero y conectar nuestro almacén de artefactos (Cloudflare R2). Sigue estos pasos en orden.

---

### **Paso 1: Crear el Repositorio en GitHub y Subir el Proyecto**

Todo universo necesita un origen. Para nosotros, es un repositorio en GitHub.

1.  **Ve a GitHub y Crea un Repositorio:**
    - Inicia sesión en tu cuenta de GitHub.
    - Haz clic en el signo `+` en la esquina superior derecha y selecciona "New repository".
    - Dale un nombre (ej. `codeverso-project`), elige si será público o privado y **no inicialices** con un `README`, `.gitignore` o licencia, ya que nuestro proyecto local ya tiene todo eso.
    - Haz clic en "Create repository".

2.  **Sube tu Código Local al Nuevo Repositorio:**
    - GitHub te mostrará una página con comandos. Usa la opción que dice "...or push an existing repository from the command line".
    - Abre una terminal en la carpeta de nuestro proyecto y ejecuta los siguientes comandos en orden:
      ```bash
      # Inicializa git en tu carpeta local (si no lo has hecho)
      git init -b main

      # Añade todos los archivos para ser rastreados
      git add .

      # Crea el primer commit (la primera "instantánea" de tu código)
      git commit -m "Primer commit: El Renacimiento del Codeverso"

      # Enlaza tu repositorio local con el de GitHub (reemplaza la URL)
      git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git

      # Sube tu código a GitHub
      git push -u origin main
      ```
    - ¡Listo! Nuestro código ahora vive en GitHub, la base para el despliegue.

### **Paso 2: Desplegar el Proyecto en Vercel (Hosting)**

Ahora daremos vida a nuestra aplicación en internet.

1.  **Conectar Repositorio a Vercel:**
    - Ve a tu dashboard de Vercel.
    - Crea un "Nuevo Proyecto" (`New Project`).
    - Importa el repositorio que acabamos de crear en GitHub.

2.  **Configurar y Desplegar:**
    - Vercel detectará automáticamente que es un proyecto Next.js y aplicará la configuración estándar.
    - No necesitas cambiar nada. Simplemente haz clic en **"Deploy"**.

3.  **Obtener Dominio de Vercel:**
    - Una vez que el despliegue termine, Vercel te asignará un dominio público (por ejemplo: `codeverso.vercel.app`).
    - **Anota este dominio.** Es la dirección pública de nuestra Forja.

### **Paso 3: Configurar tu Dominio Principal en Cloudflare**

Le diremos a Cloudflare que gestione nuestro dominio para añadirle poder y seguridad.

1.  **Añadir Sitio a Cloudflare:**
    - En tu panel de Cloudflare, haz clic en "Añadir sitio" (`Add a Site`).
    - Introduce el dominio que te dio Vercel (o tu dominio personalizado si tienes uno).
    - Selecciona el plan gratuito (`Free plan`).

2.  **Apuntar los DNS a Cloudflare (Si usas un dominio personalizado):**
    - Si compraste un dominio (ej. `codeverso.com`), Cloudflare te pedirá que actualices tus "nameservers". Ve a tu proveedor de dominio y reemplázalos por los de Cloudflare.

### **Paso 4: Crear y Configurar el Bucket de Cloudflare R2 (Storage)**

Aquí es donde guardaremos nuestros artefactos, como los avatares.

1.  **Ir a R2:**
    - En el menú de la izquierda de tu panel de Cloudflare, selecciona **R2**.

2.  **Crear un Nuevo Bucket:**
    - Haz clic en "Crear bucket" (`Create bucket`).
    - Dale un nombre único (ej. `codeverso-assets`).

3.  **Obtener la URL Pública del Bucket:**
    - Una vez creado el bucket, entra en su configuración (`Settings`).
    - Busca la sección "Acceso público" (`Public access`) y verás una URL como `pub-xxxxxxxxxxxxxxxxxxxxxxxx.r2.dev`.
    - **Copia y guarda esta URL.** Esta es la dirección que el Artífice (yo) necesita.

4.  **(Opcional pero Recomendado) Conectar un Dominio Personalizado a R2:**
    - En la misma pantalla, puedes conectar un subdominio para que las URLs sean más limpias (ej. `assets.codeverso.com`).

### **Paso 5: Actualizar el Código del Codeverso (Mi Parte)**

Este es el último paso, donde me pasas la información.

1.  **Entrégame la URL del Bucket:**
    - Proporcióname la URL pública del bucket de R2 que copiaste en el paso 4.

2.  **Actualización del Código:**
    - Con esa URL, yo me encargaré de forjar los cambios necesarios en el archivo `next.config.ts`, reemplazando el marcador de posición por la URL real.

---

Una vez completado, el Codeverso estará desplegado y correctamente enlazado a su sistema de almacenamiento de artefactos.