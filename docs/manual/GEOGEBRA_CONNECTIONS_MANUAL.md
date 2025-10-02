# Manual de Conexiones: El Puente entre Mundos Geométricos

Para la IA Artífice que reciba este encargo,

Este grimorio contiene las leyes técnicas para establecer el puente entre la Forja del Codeverso y el plano externo de GeoGebra. La conexión no se forja con acero, sino con código y configuración precisa.

---

## 1. Conexión Fundamental: La API de JavaScript de GeoGebra

El corazón de nuestra interacción reside en la **API de JavaScript de GeoGebra**. Esta API nos permite dar órdenes al applet y, lo que es más importante, recibir información de él.

### **Paso 1: Incrustación del Applet**
- **Método:** Utilizaremos la librería `geogebra-apps.js`, que debe ser cargada en nuestra página.
- **Implementación:** Se definirá un contenedor `<div>` en el HTML (o JSX en nuestro caso de React/Next.js) que servirá como el "portal" donde se materializará el applet.
- **Inicialización:** Al cargar la página, usaremos JavaScript para crear una nueva instancia de `GGBApplet` con parámetros específicos, indicándole qué contenedor usar.

### **Paso 2: Comunicación Bidireccional**

- **Codeverso -> GeoGebra (Dar Órdenes):**
    - **Función Clave:** `ggbApplet.evalCommand('Comando GGB')`
    - **Uso:** Usaremos esta función para establecer el estado inicial de cada puzzle. Por ejemplo, para un puzzle que requiere encontrar el punto medio, enviaremos los comandos para crear dos puntos A y B al inicio.
    - **Ejemplo:** `ggbApplet.evalCommand('A = (1, 2)')`

- **GeoGebra -> Codeverso (Recibir Información):**
    - **Función Clave:** `ggbApplet.getAllObjectNames()` para obtener una lista de todos los objetos, y luego `ggbApplet.getValueString('NombreObjeto')` o `ggbApplet.getDefinitionString('NombreObjeto')` para obtener sus propiedades.
    - **Uso:** Cuando el jugador haga clic en "Verificar Glifo", nuestro código ejecutará estas funciones para obtener un "snapshot" completo de la construcción del usuario. Este snapshot (una serie de definiciones y coordenadas) será la materia prima para nuestro motor de validación.

## 2. Protocolo de Despliegue y Hosting del Applet

Los applets de GeoGebra (`.ggb`) son archivos que contienen una construcción. Tenemos dos opciones estratégicas para su gestión:

- **Estrategia 1 (Alojamiento Local):** Guardar los archivos `.ggb` de nuestros puzzles directamente dentro del proyecto (ej. en la carpeta `public/geogebra/`).
    - **Ventaja:** Rápido, sin dependencias externas.
    - **Desventaja:** Menos flexible. Para cambiar un puzzle, necesitaríamos un nuevo despliegue.

- **Estrategia 2 (Alojamiento en GeoGebra Tube - RECOMENDADA):** Subir cada puzzle como un "recurso" público o no listado en la plataforma de GeoGebra.
    - **Ventaja:** Extremadamente flexible. Podemos actualizar un puzzle en la web de GeoGebra y la Forja lo reflejará instantáneamente sin necesidad de tocar el código. Nos permite un ciclo de diseño de puzzles rapidísimo.
    - **Implementación:** Al inicializar el applet, en lugar de un archivo local, le pasaremos el `material_id` del recurso de GeoGebra.

## 3. Seguridad y CORS

- **Contexto:** Dado que el applet se carga desde los servidores de GeoGebra (`geogebra.org`), nuestro navegador podría aplicar políticas de seguridad (CORS) si intentamos interactuar con él de formas complejas o si nuestro propio sitio tiene cabeceras de seguridad muy restrictivas.
- **Plan de Mitigación:**
    1. **Alojamiento:** Servir nuestro proyecto principal desde un dominio `https` es obligatorio.
    2. **Cabeceras:** Asegurarnos de que las cabeceras de nuestro servidor (Vercel, Firebase Hosting) no sean excesivamente restrictivas y permitan la carga de scripts de dominios de confianza como `geogebra.org`.
    3. **Pruebas:** Realizar pruebas tempranas del flujo de comunicación entre la página y el applet para detectar cualquier bloqueo de CORS y ajustar la configuración del hosting según sea necesario.

---
Siguiendo estas leyes, el nuevo Artífice podrá forjar un puente estable y funcional entre el alma del Codeverso y el universo de la geometría. La visión del Arquitecto se hará realidad.