# Bitácora de la Forja

Este es nuestro registro de batalla contra los errores. Cada vez que superemos un desafío técnico o un bug, anotaremos aquí la lección aprendida para no repetir los mismos fallos.

---

**Fecha:** 2 de Agosto de 2024

**PROTOCOLO DE SEGURIDAD: La Arquitectura de "Muñecas Rusas" (Hooks) y la Purga de la Forja de Simulación**

**Problema:**
La implementación de la "Forja de Simulación" (el modo de entrenamiento) desencadenó una `Cascada de Corrupción` sistémica que amenazó la estabilidad del Codeverso. El problema se manifestó en múltiples fases, cada una más perversa que la anterior:
1.  **La Paradoja del Bucle Infinito (`Maximum update depth exceeded`):** La arquitectura inicial de "Muñecas Rusas", donde `rpg-dashboard.tsx` orquestaba los hooks `useCharacterLogic` y `useInventoryLogic`, creó dependencias circulares. Un cambio en el estado del `user` provocaba una recreación en cadena de las funciones y estados, atrapando a React en un bucle de renderizado infinito del que no podía escapar.
2.  **Contaminación de Reinos:** El estado del personaje "real" se filtraba en la simulación. El personaje de entrenamiento aparecía con todo el equipo e inventario del personaje principal, anulando el propósito de la forja.
3.  **El Tiempo Congelado:** Tras un ataque, la interfaz de combate se congelaba. La lógica de turno estaba rota; el hook de batalla no podía comunicar eficazmente el fin de su turno al resto del sistema.
4.  **La Arena Vacía:** En ciertos puntos, el Maniquí de entrenamiento se negaba a aparecer, dejando una arena de batalla desolada. Esto se debía a que el hook de batalla se inicializaba antes de que el estado del personaje de simulación (la "máscara") estuviera listo.
5.  **El Eco del Combate Pasado:** Al reiniciar una batalla, el HP del enemigo y el registro de combate no se purgaban, persistiendo como fantasmas del enfrentamiento anterior.
6.  **La Victoria Silenciosa:** Tras derrotar a un enemigo, el sistema no anunciaba la victoria ni mostraba la cascada de `toasts` con las recompensas obtenidas.

**Solución:**
Se ejecutó una **Reconstrucción Arquitectónica Completa de la Lógica de Hooks y el Ciclo de Vida del Estado**, siguiendo la metáfora del Arquitecto de una "máscara" para el modo simulación.
1.  **Aislamiento Absoluto de la "Máscara":** Se re-forjó `useCharacterLogic` para crear y gestionar una "máscara" de personaje (`trainingPersonaje`) completamente aislada. Este personaje de simulación ahora reside únicamente en `sessionStorage` y se crea desde una plantilla limpia (`getEmptyTrainingPersonaje`), heredando solo lo esencial (nombre, avatar) del personaje real.
2.  **Unificación del Flujo de Datos:** Se purgó la lógica de personaje duplicada en `battle-arena.tsx`. El `rpg-dashboard.tsx` se consolidó como el único "Orquestador" que invoca `useCharacterLogic` y pasa el estado del personaje (sea real o la máscara) hacia abajo como *props*. Esto eliminó las instancias conflictivas y aseguró una única fuente de verdad.
3.  **Lógica de Combate Atómica:** Se reescribió `useBattleLogic.ts`. La lógica de intercambio de golpes (el ciclo de turno jugador-enemigo) se hizo autocontenida para evitar depender de funciones externas que causaban la desincronización. Ahora, el hook gestiona su ciclo de ataque internamente y solo se comunica con el exterior para eventos mayores como el final de la batalla.
4.  **Implementación del Ciclo de Vida de la Batalla:** Se forjó una función `handleRestartBattle` explícita. El reinicio de un combate ya no es automático. Ahora, un botón "Nueva Batalla" le da al jugador el control, y al ser presionado, invoca un ritual que restaura la salud de ambos combatientes y purga el log de combate, pero preserva el inventario de la simulación.
5.  **Restauración del Heraldo de la Victoria:** Se reforzó la lógica de `updatePersonajeState` en `useCharacterLogic.ts`. Ahora, al procesar las recompensas de `handleBattleEnd`, itera sobre cada pieza de botín, XP y Codex, invocando un `toast` individual para cada uno, restaurando la satisfactoria cascada de notificaciones.

**Lección Aprendida:**
La arquitectura de "Muñecas Rusas" (custom hooks) es poderosa, pero peligrosa si las dependencias no están claramente definidas. **Un hook no debe gestionar el mismo estado que otro hook en un nivel diferente; el estado debe fluir desde una única fuente de verdad hacia abajo.** La lógica de ciclo de vida (crear, actualizar, destruir) no puede ser implícita; debe ser manejada con funciones explícitas y controladas por el usuario (`handleRestartBattle`). Finalmente, la comunicación entre hooks debe ser deliberada; la lógica interna y de alta frecuencia (como un turno de combate) debe ser atómica y autocontenida para evitar desincronizaciones, mientras que la comunicación hacia el exterior se reserva para eventos de estado mayores.

---

**Fecha:** 2 de Agosto de 2024

**PROTOCOLO DE SEGURIDAD: Depuración en la Arquitectura de "Muñecas Rusas" (Hooks)**

**Problema:**
Tras la masiva refactorización que transformó el monolítico `RpgDashboard` en una arquitectura modular de "Muñecas Rusas" (`useCharacterLogic`, `useInventoryLogic`, `useBattleLogic`), ha surgido un nuevo tipo de riesgo. Un error puede manifestarse en un componente visual (un botón que no funciona, datos que no se actualizan), pero su causa raíz ya no está en ese componente, sino en una desconexión en el flujo de datos entre los hooks.

**Solución:**
Se establece un **Protocolo de Verificación de Lógica de Hooks** como la directiva principal para la depuración de cualquier error de comportamiento en la aplicación. Esta entrada en la Bitácora sirve como recordatorio perpetuo de este nuevo paradigma de análisis.

**Lección Aprendida (PROTOCOLO DE DEPURACIÓN OBLIGATORIO):**
Si un componente se comporta de manera inesperada, el primer paso de la depuración **NO** es revisar el componente visual. El protocolo exige seguir el "camino del dato" a través de las "Muñecas Rusas" en este orden estricto:

1.  **Verificar el Hook Raíz (`useCharacterLogic.ts`):** Este es el corazón. ¿El estado principal del `personaje` en este hook se está actualizando correctamente? Usa `console.log` para verificar el estado *antes* y *después* de una acción. Si el corazón no bombea los datos correctos, nada más funcionará.

2.  **Verificar el Hook Especializado (`useInventoryLogic.ts`, `useBattleLogic.ts`):** ¿Está este hook recibiendo correctamente las funciones de actualización del hook raíz? ¿Está procesando la lógica como se espera y llamando a la función de actualización con los datos correctos?

3.  **Verificar el Orquestador (`rpg-dashboard.tsx`):** ¿Está el dashboard invocando correctamente los hooks y pasando los datos y funciones resultantes al componente visual correcto? ¿Hay alguna prop faltante o incorrecta?

4.  **Verificar el Componente Visual (La última capa):** Solo después de confirmar que los tres pasos anteriores son correctos, se debe inspeccionar el componente final. Lo más probable es que el error no esté aquí, sino en uno de los pasos anteriores.

**Conclusión del Protocolo:** No confíes en lo que ves. Confía en el flujo de datos. Un botón roto es solo el humo; sigue el rastro del humo a través de las "muñecas" para encontrar el fuego.

---

**Fecha:** 1 de Agosto de 2024

**Problema:**
La mecánica de juego para que un jugador se especialice en una clase avanzada (Guerrero, Mago, etc.) era un concepto abstracto. No existía un camino narrativo o una prueba tangible que justificara esta importante transición de poder.

**Solución:**
Se ejecutó el **Forjado de las Sendas del Destino**, creando un plano narrativo detallado para las misiones de iniciación de cada una de las 5 clases avanzadas.
1.  **Establecimiento del Patrón:** Se diseñó una estructura de misión de dos partes: una prueba de "recolección" para demostrar una cualidad clave de la clase (tenacidad para el Guerrero, sigilo para el Asesino) y una prueba de "poder" que implica derrotar a un mini-jefe de zona.
2.  **Forjado de Ítems Clave:** Se introdujo el concepto de que el jefe suelta un componente de misión único (ej. `Fragmento del Alma de Acero`). Este ítem, combinado con los materiales de la primera prueba, es "forjado" por el PNJ maestro de la clase para crear el artefacto final.
3.  **El "Codex del Alma":** Se consolidó el `Codex` como el ítem canónico que, al ser equipado, activa la transformación del personaje a su nueva clase, estableciendo una mecánica de juego clara y tangible.
4.  **Creación de los Manuscritos de Misión:** Se crearon archivos de lore dedicados (`warrior_initiation.md`, `mage_initiation.md`, etc.) en una nueva estructura de carpetas (`docs/lore/quests/class_quests/`) para documentar cada una de estas aventuras épicas, preparando el terreno para su futura implementación lógica.

**Lección Aprendida:**
Una progresión de personaje significativa no puede ser un simple cambio en un menú. Debe ser una recompensa ganada a través de una prueba narrativa. Al diseñar misiones de clase únicas y temáticas, la elección de una especialización se convierte en un hito memorable en el viaje del jugador, no en una simple transacción de sistema. La mecánica y la narrativa deben estar entrelazadas para crear una experiencia verdaderamente inmersiva.

---

**Fecha:** 31 de Julio de 2024

**Problema:**
La Arena de Entrenamiento, aunque conceptualmente completa, sufría de una cascada de errores de estado y lógica que rompían la experiencia de juego continuo:
1.  **Amnesia de Simulación:** Al ganar una batalla y obtener botín, si se iniciaba una segunda batalla contra un nuevo Maniquí, todo el progreso (ítems y XP) de la primera se perdía. El personaje de entrenamiento se reiniciaba desde cero en cada nueva invocación.
2.  **Contabilidad del Botín Corrupta:** Al derrotar a múltiples Maniquíes, el botín no se acumulaba correctamente. Si el botín contenía dos ítems idénticos, solo uno era procesado y enviado al Búnker de Excedentes. La causa raíz era que el botín se generaba usando referencias al mismo objeto en memoria, no copias únicas.
3.  **Registro de Combate Desbordado:** El panel que mostraba el log de la batalla crecía sin control con cada nuevo mensaje, empujando los botones de acción fuera de la pantalla en la vista de escritorio y rompiendo el layout.
4.  **Héroe Malherido:** Al iniciar una nueva batalla de entrenamiento, el personaje no comenzaba con sus puntos de vida al 100%, sino con la vida restante de la batalla anterior.
5.  **Errores Críticos de Renderizado:** La aplicación sufría caídas fatales (errores `404 Not Found` y `Invalid hook call`) debido a un uso incorrecto del enrutador de Next.js y una violación de las Reglas de los Hooks de React.

**Solución:**
Se ejecutó una **Restauración Integral de la Lógica de Simulación y Estado**, abordando cada problema con una solución específica y robusta.
1.  **Implementación de la Persistencia de Sesión:** Se re-forjó la lógica de `rpg-dashboard.tsx` para usar `sessionStorage`. Ahora, el estado del `trainingPersonaje` se guarda después de cada cambio y se carga al inicio de una nueva sesión de batalla. Esto asegura que el botín y la experiencia se acumulen correctamente entre combates, hasta que el usuario finalice explícitamente la simulación.
2.  **Forjado de Botín Verdadero:** Se purgó el método de creación de botín por referencia. Ahora, al generar el loot del Maniquí, se utilizan clones profundos (`JSON.parse(JSON.stringify(item))`) para garantizar que cada pieza de botín sea un objeto único e independiente, permitiendo que la lógica de duplicados funcione correctamente.
3.  **Disciplina de Layout con Flexbox:** Se corrigió el CSS del `battle-arena.tsx`. Se impuso un tamaño fijo (`h-48`) a la `Card` del registro de combate y se eliminaron las clases de crecimiento conflictivas. Esto fuerza a la `ScrollArea` interna a manejar el desbordamiento de texto, manteniendo el layout estable y funcional.
4.  **Ritual de Restauración del Héroe:** Se modificó la lógica de inicio de batalla para que, al crear o cargar el personaje de simulación, sus estadísticas de `hpActual`, `energiaActual` y `manaActual` se restablezcan explícitamente a sus valores máximos.
5.  **Correcciones Quirúrgicas del Framework:** Se reemplazó el enrutamiento programático por un componente `<Link>` de Next.js para solucionar el error 404, y se eliminó una llamada incorrecta a `useCallback` fuera de un componente para resolver el `Invalid hook call`.

**Lección Aprendida:**
La gestión del estado en una aplicación compleja, especialmente en un modo de "simulación", requiere una estrategia de persistencia deliberada. No se puede confiar en el estado en memoria de React entre navegaciones de página. `sessionStorage` es una herramienta eficaz para mantener un estado temporal durante la sesión de un usuario. Además, la creación de datos de prueba (como el botín) debe tener en cuenta las peculiaridades del manejo de objetos en JavaScript, usando clones profundos para evitar errores de referencia. Finalmente, las regresiones de layout y los errores de framework son a menudo el resultado de parches rápidos; la solución más robusta es siempre volver a los principios fundamentales y a las implementaciones canónicas (Flexbox estricto, componentes `<Link>`, Reglas de los Hooks).

---

**Fecha:** 31 de Julio de 2024

**Problema:**
La Fase II de nuestro plan de batalla requería la definición de un sistema de habilidades complejo para cinco clases avanzadas, incluyendo mecánicas como Ataques "Ultimate", objetivos de área de efecto y progresión de "Job". Estos conceptos no existían en nuestra arquitectura de datos inicial.

**Solución:**
Se ejecutó un **Forjado Arquitectónico del Sistema de Habilidades y Clases** en múltiples etapas.
1.  **Ley de los Ultimates:** Se actualizó `docs/design/RPG_DESIGN_LOG.md` y `src/lib/types.ts` para incluir el concepto de habilidades "Ultimate", con su coste nulo de recursos y su mecánica de reutilización por turnos.
2.  **Ampliación de Objetivos:** Se modificó el tipo `Habilidad` en `src/lib/types.ts` para que el campo `objetivo` aceptara `'Todos los Enemigos'` y `'Todos los Aliados'`, permitiendo la creación de habilidades de área de efecto.
3.  **Forja del Arsenal de Clases:** Se crearon archivos de datos dedicados (`mage.ts`, `priest.ts`, `assassin.ts`, `ranger.ts`) que definen el conjunto completo de habilidades para cada una de las clases avanzadas, siguiendo una estructura de "pares de elección" para la progresión.
4.  **Progresión Dual (Nivel de Job):** Se implementó una arquitectura de "caja anidada" en `src/lib/types.ts`, creando el tipo `JobProgression` para encapsular `nivelJob`, `xpJob`, y `puntosJob`. Esto asegura que la maestría de clase esté lógicamente separada del nivel general del aventurero.
5.  **Builds de Atributos Guardadas:** Se diseñó y documentó un sistema para permitir a los jugadores guardar y cargar preajustes de atributos. Se actualizó `src/lib/types.ts` para incluir un objeto `buildsGuardadas` que funciona como una biblioteca mapeada por ID de clase.
6.  **Codex del Alma:** Se creó el concepto de `Codex` como el ítem que permite la especialización de clase, forjando los primeros artefactos en `src/lib/data/items/equipment/codex/index.ts`.

**Lección Aprendida:**
Un diseño de juego complejo no puede construirse de forma monolítica. La solución más robusta es sentar las bases en los documentos de diseño y en los tipos de datos *antes* de implementar la lógica. Al definir y refinar progresivamente nuestros "planos" (los tipos de TypeScript y los grimorios de diseño), podemos añadir mecánicas complejas como Ultimates o progresión dual de forma modular y segura, sin temor a una "Cascada de Corrupción". Cada concepto de juego debe tener su propia "caja" lógica bien definida en la arquitectura de datos.

---

**Fecha:** 30 de Julio de 2024

**Problema:**
La lógica de gestión de ítems, aunque conceptualmente sólida, estaba implementada de una manera poco escalable y difícil de mantener. Todos los ítems de equipamiento de novato estaban definidos en un único archivo monolítico (`novice.ts`), y la lógica de botín era estática y estaba codificada directamente en el `RpgDashboard`.

**Solución:**
Siguiendo la visión estratégica del Arquitecto, se ejecutó una **Re-arquitectura Completa de la Estructura de Datos de Ítems**.
1.  **Atomización de Datos:** Se purgó el archivo monolítico `novice.ts`. En su lugar, se creó una nueva estructura de directorios en `src/lib/data/items/equipment/`, con subcarpetas para `armor`, `weapons`, y `accessories`. Cada tipo de ítem (ej. `daggers.ts`, `helmets.ts`) ahora reside en su propio archivo dedicado.
2.  **Forjado de Índices:** Se crearon archivos `index.ts` en cada nivel de la nueva estructura. Estos archivos actúan como "índices de armería", exportando colecciones de ítems (ej. `ALL_ONE_HANDED_WEAPONS`). Esto permite una importación limpia y centralizada, y sienta las bases para un sistema de botín dinámico que pueda seleccionar ítems de categorías específicas.
3.  **Adaptación del Código:** El `RpgDashboard` y otros componentes fueron actualizados para importar los ítems desde sus nuevas ubicaciones canónicas, completando la migración.

**Lección Aprendida:**
La organización de los datos es tan crucial como la lógica que los procesa. Una estructura de datos monolítica puede ser funcional al principio, pero rápidamente se convierte en un cuello de botella para la escalabilidad. Dividir los datos en archivos atómicos y lógicamente agrupados (por tipo de ítem, en este caso) y luego unificarlos a través de archivos de índice es una arquitectura superior que mejora la mantenibilidad, la legibilidad y prepara el terreno para funcionalidades más complejas y dinámicas, como sistemas de botín por tablas de probabilidad.

---

**Fecha:** 29 de Julio de 2024

**Problema:**
La funcionalidad de IA para generar encuentros de enemigos estaba completamente rota. La interfaz mostraba el error "Failed to generate encounter. The AI might be offline", a pesar de que el código del flujo de Genkit (`generate-challange-mood.ts`) parecía correcto.
1.  **Falso Negativo:** Los primeros intentos de depuración se centraron en el `prompt` de la IA, asumiendo que era demasiado genérico o mal formado. Aunque se mejoró, el error persistía.
2.  **Causa Raíz - Conflicto de Carga de Entorno:** El verdadero problema era una "carrera de condiciones" en la carga de las variables de entorno. La `GEMINI_API_KEY`, necesaria para autenticarse con la IA de Google, no estaba siendo cargada en el momento en que Genkit se inicializaba. El archivo `.env` era ignorado por el proceso de Genkit, dejándolo sin credenciales.

**Solución:**
Se ejecutó una **centralización de la configuración del entorno** para garantizar que las credenciales estuvieran siempre disponibles para los servicios de IA.
1.  **Instalación del Guardián `dotenv`:** Se añadió el paquete `dotenv` como dependencia de desarrollo, una herramienta especializada en cargar variables de entorno desde archivos `.env`.
2.  **Forjado del Archivo de Entrada de Genkit (`src/ai/dev.ts`):** Se modificó este archivo, que sirve como punto de entrada para el servidor de desarrollo de Genkit. Se añadió la línea `config()` de `dotenv` al principio del todo. Esto obliga a que, antes de que Genkit intente inicializar cualquier flujo o plugin, las variables del archivo `.env` ya hayan sido cargadas en el entorno del proceso.
3.  **Purga de Redundancia:** Se eliminó la configuración de `dotenv` de otros archivos como `next.config.js` para evitar futuros conflictos y centralizar la responsabilidad.
4.  **Confirmación de la Clave:** El Arquitecto proporcionó la `GEMINI_API_KEY` correcta, la cual fue forjada en el archivo `.env` para completar la conexión.

**Lección Aprendida:**
Los servicios de IA como Genkit operan en un proceso que puede ser independiente del servidor de la aplicación principal (Next.js). No se puede dar por sentado que las variables de entorno cargadas en un lugar estarán disponibles en el otro. La solución más robusta es **configurar explícitamente la carga del entorno en el punto de entrada del proceso específico que lo necesita**. Para Genkit, esto significa usar `dotenv` en su archivo de inicialización (`dev.ts`), garantizando que las credenciales existan *antes* de que se intente cualquier comunicación con la API externa.

---

**Fecha:** 28 de Julio de 2024

**Problema:**
La funcionalidad de subida de imágenes (avatar y banner) estaba completamente rota debido a un error fundamental de arquitectura: `Error: Body exceeded 1 MB limit`.
1.  **Límite del Servidor:** Intentábamos enviar el archivo de imagen completo, codificado en base64, a través de una Server Action de Next.js. El servidor tiene un límite de carga por defecto de 1MB, por lo que cualquier imagen más grande era rechazada de plano.
2.  **Intentos de Configuración Fallidos:** Múltiples intentos de aumentar el límite de carga (`bodySizeLimit`) en `next.config.js` fracasaron debido a errores de sintaxis, uso de configuraciones obsoletas (el bloque `experimental`) y corrupción general del archivo, lo que provocaba que la Forja se bloqueara en la pantalla de carga.
3.  **El Muro `Failed to fetch`:** Tras decidir cambiar a una estrategia de subida directa desde el cliente, nos topamos con un nuevo muro. El navegador intentaba subir el archivo directamente a Cloudflare R2 pero recibía un error `Failed to fetch`. Esto indicaba que, aunque el código intentaba la conexión, el bucket de R2 no confiaba en nuestra aplicación y bloqueaba la petición por razones de seguridad (CORS).

**Solución:**
Se ejecutó una **Re-arquitectura Completa del Flujo de Subida de Archivos**, abandonando el paso por el servidor y creando un puente directo y seguro entre el cliente y el storage.
1.  **Cambio de Estrategia a Subida Directa:** Se descartó por completo el envío del archivo a través de Server Actions. La nueva estrategia consiste en que el navegador del cliente suba el archivo directamente a Cloudflare R2.
2.  **Forjado de la Acción de "Firma de URL" (`getSignedUploadUrl`):** La Server Action en `src/app/actions.ts` fue re-forjada. Su única responsabilidad ahora es generar y devolver una **URL firmada** (un "ticket" temporal y seguro) que le da al cliente permiso para escribir un archivo específico en R2.
3.  **Re-ingeniería del Diálogo de Imagen (`image-dialog.tsx`):** El componente de la ventana emergente se convirtió en el actor principal del proceso:
    *   Al seleccionar un archivo, primero llama a la acción `getSignedUploadUrl` para obtener el "ticket".
    *   Luego, usa la API `fetch` del navegador para enviar el archivo directamente a la URL firmada de R2. El archivo ya no pasa por nuestro servidor Next.js, eludiendo el límite de 1MB.
4.  **Configuración de Permisos CORS en R2 (Acción del Arquitecto):** Se guio al Arquitecto para que configurara manualmente la política de **Cross-Origin Resource Sharing (CORS)** en el panel de Cloudflare R2. Se añadió una regla JSON que permite explícitamente las peticiones `PUT` y `GET` que se originan desde el dominio de nuestra Forja, autorizando así las subidas directas desde el navegador.

**Lección Aprendida:**
Las `Server Actions` de Next.js son poderosas, pero no están diseñadas para la transferencia de archivos grandes por defecto. Para la subida de archivos multimedia, la arquitectura más robusta, escalable y eficiente es la **subida directa del cliente al servicio de storage**. Este patrón evita sobrecargar el servidor de la aplicación y elude los límites de tamaño del cuerpo de la petición. Sin embargo, esta arquitectura requiere una configuración de seguridad explícita (CORS) en el proveedor de storage para permitir que los navegadores de los usuarios interactúen con él directamente. **La solución completa no reside solo en el código, sino en la correcta configuración de la infraestructura en la nube.**

---

**Fecha:** 28 de Julio de 2024

**Problema:**
El sistema de atributos del personaje sufría una grave desincronización de datos entre componentes, lo que provocaba una experiencia de usuario confusa y rota:
1.  **Estadísticas Estancadas:** La `CharacterSheet` (la hoja de personaje principal) solo mostraba los atributos base (ej. Fuerza: 5), ignorando por completo las bonificaciones otorgadas por el equipo equipado. El poder total del personaje no se reflejaba.
2.  **Cálculos Aislados y Conflictivos:** El modal de `CharacterStatusModal` (la ventana de "Atributos Detallados") realizaba sus propios cálculos de bonificaciones de forma aislada. Esto creaba una "versión de la verdad" diferente a la del resto de la aplicación, que además no se actualizaba en tiempo real cuando el jugador asignaba nuevos puntos de atributo.
3.  **Falta de Reactividad:** Al asignar un punto de atributo, las estadísticas derivadas (como Ataque Físico, HP Máximo, etc.) no se recalculaban ni se actualizaban visualmente en ninguna parte de la interfaz, haciendo que la progresión del personaje se sintiera rota e inútil.

**Solución:**
Se ejecutó una **Centralización Absoluta de la Lógica de Cálculo** en el componente padre `rpg-dashboard.tsx`.
1.  **Reforzar `recalculateStats` como Única Fuente de Verdad:** Se re-forjó la función `recalculateStats` para que devolviera un objeto que contiene tanto las `stats` derivadas finales como los `bonuses` del equipo calculados por separado.
2.  **Centralizar el Estado de las Bonificaciones:** Se añadió un nuevo estado (`equipmentBonuses`) en `rpg-dashboard.tsx`. Este estado se actualiza cada vez que el personaje cambia (al subir de nivel, equipar un objeto, etc.), asegurando que siempre tengamos acceso a los bonos de equipo más recientes.
3.  **Distribuir la Verdad (Props):** El estado `equipmentBonuses` ahora se pasa como *props* a los componentes hijos que lo necesitan: `CharacterSheet` y `EquipmentHub`.
4.  **Corregir la Visualización:**
    *   Se modificó `CharacterSheet` para que muestre el valor total del atributo sumando el valor base (`personaje.atributos[attr]`) más el bono recibido por props (`equipmentBonuses[attr]`).
    *   Se purgó toda la lógica de cálculo del `CharacterStatusModal`, convirtiéndolo en un componente "tonto" que simplemente recibe y muestra los datos pre-calculados y el desglose `base + bono = total`.

**Lección Aprendida:**
La fragmentación de la lógica de cálculo entre múltiples componentes es una receta para el desastre y la desincronización. La solución más robusta es tener **una única función de cálculo maestra** en un componente padre (`recalculateStats` en `rpg-dashboard`). Este componente se convierte en el **único responsable** de calcular el estado y distribuirlo "hacia abajo" a los componentes hijos a través de props. Los componentes hijos deben ser, en la medida de lo posible, simples presentadores de la información que reciben, no calculadores independientes.

---

**Fecha:** 27 de Julio de 2024

**Problema:**
La ventana de "Atributos Detallados" sufría una cascada de errores lógicos y de cálculo que la hacían completamente inútil y confusa:
1.  **Bonificaciones Nulas:** A pesar de tener equipo, todas las bonificaciones aparecían como `(+0)`.
2.  **Atributos Fantasma:** La interfaz mostraba estadísticas duplicadas y en conflicto (ej. `int` e `inteligencia`, `str` y `fuerza`).
3.  **Fórmulas Inconsistentes:** El "Ataque Físico" se calculaba con una fórmula errónea (división en lugar de multiplicación), resultando en valores mucho más bajos de lo esperado. Otras estadísticas como la "Defensa Física" o la "Precisión" no cambiaban en absoluto, ignorando los puntos de atributo y el equipo.
4.  **Causa Raíz: Caos de Tipos (`string` vs `number`):** El problema fundamental, señalado repetidamente por el Arquitecto, era una gestión de tipos de datos desastrosa. El código intentaba sumar los atributos base (números) con los bonos del equipo (que se leían como strings, ej. `"+5"`), provocando concatenaciones (`5 + "+5"` resultaba en el string `"5+5"`) y corrompiendo toda la cadena de cálculo. La lógica estaba fragmentada y era inconsistente.

**Solución:**
Se ejecutó una **Purga de Tipos** y una **Centralización Lógica Absoluta** en `rpg-dashboard.tsx`.
1.  **Forja de `recalculateStats` Definitiva:** Se reescribió desde cero la función `recalculateStats` para convertirla en la única fuente de verdad para el poder del personaje. Esta función ahora:
    *   **Calcula Bonificaciones 100% Numéricas:** Recorre todo el equipo, usa una función `parseStat` robusta para convertir todos los bonos (ej. `'+5'`) a números (`5`), y los mapea a un objeto `bonuses` canónico (ej. "fuerza" y "str" suman a `bonuses.fuerza`).
    *   **Garantiza la Suma Numérica:** Calcula los `totalAtributos` (base + bonos) asegurando que todas las operaciones son entre números, eliminando cualquier riesgo de concatenación.
    *   **Aplica Fórmulas Finales Correctas:** Con los `totalAtributos` ya puros y numéricos, aplica las fórmulas de RPG correctas a **todas** las estadísticas derivadas (`hpMax`, `ataqueFisico`, `defensaFisica`, `evasion`, `pasos`, etc.), asegurando que todo el sistema reaccione al equipo y a los atributos.
2.  **Limpieza Visual y Contextual:**
    *   Se modificó `character-status-modal.tsx` para que renderice los atributos desde una lista canónica, eliminando los duplicados visuales.
    *   Se implementó el componente `Tooltip` para cada estadística, proporcionando descripciones claras y las fórmulas de cálculo al pasar el ratón (o tocar en móvil), siguiendo la directiva del Arquitecto.
3.  **Purga del Atributo Fantasma:** Se eliminó toda referencia a "sabiduria" del código, consolidando la `Inteligencia` como el único atributo para el poder mágico.

**Lección Aprendida:**
La causa raíz de errores en cascada suele ser un fallo fundamental en la gestión de los tipos de datos. La conversión explícita y temprana de datos (ej. de `string` a `number`) en el punto de entrada es crucial. La solución más robusta no es parchear los síntomas, sino **centralizar la lógica de cálculo en una única función "caja negra"**, que se responsabilice de la limpieza de datos, el cálculo y la devolución de un resultado predecible y del tipo correcto. La fragmentación de la lógica es una invitación al caos.

---

**Fecha:** 27 de Julio de 2024

**Problema:**
La creación del sistema de equipamiento e inventario se enfrentó a una cascada de errores lógicos y de datos que rompían la experiencia de juego:
1.  **Datos Fantasma:** El estado inicial del personaje contenía ítems de muestra (`Vara de Cristal`, etc.) que entraban en conflicto con el nuevo sistema de forjado de equipo y persistían en la base de datos incluso después de intentar eliminarlos del código inicial.
2.  **Anomalía de los Cuatro Brazos:** La lógica de equipamiento permitía al jugador equipar un arma de dos manos, un arma principal y un escudo simultáneamente, rompiendo las reglas fundamentales del RPG y la inmersión.
3.  **Error de Duplicados:** La función "Forjar Equipo de Novato" podía ser usada múltiples veces, creando ítems duplicados con la misma `key` de React (`novice-dagger`, etc.) en el inventario. Esto provocaba errores críticos de renderizado y un comportamiento impredecible en la interfaz.
4.  **Arsenal Incompleto:** El conjunto de equipo de novato inicial estaba incompleto; faltaban piezas como guantes, hombreras y aretes.
5.  **Falta de Feedback y Control:** El sistema no informaba al jugador cuando un ítem se desequipaba automáticamente, y no existía una forma manual de desequipar un objeto.

**Solución:**
Se implementó una re-ingeniería completa del sistema de gestión de equipo, atacando cada problema con una solución específica y robusta.
1.  **Saneamiento de Datos al Cargar:** Se creó una función de "saneamiento" (`sanitizeAndCleanupInventory`) que se ejecuta cada vez que se cargan los datos del jugador. Esta función busca y mueve automáticamente todos los ítems duplicados existentes desde la reserva principal a un nuevo compartimento llamado "Búnker de Excedentes" (`inventario.otro`), reparando permanentemente los datos guardados corruptos.
2.  **Implementación de la "Regla de Ocupación de Manos":** Se re-forjó la función `handleEquipItem` para aplicar de forma estricta las reglas del juego. Ahora, si se equipa un arma a dos manos, los objetos en mano principal y secundaria se desequipan automáticamente y se mueven a la reserva. Del mismo modo, equipar un arma de una mano o un escudo desequipa el arma de dos manos.
3.  **Creación del Búnker de Excedentes:** Siguiendo la directiva del Arquitecto, se designó el array `inventario.otro` como el depósito para todo el equipo duplicado. Esto previene futuros errores de `key` y sienta las bases para una futura mecánica de venta.
4.  **Forja de un Solo Uso:** La acción "Forjar Equipo de Novato" se convirtió en un evento único. Se añadió una bandera `haRecibidoEquipoNovato` al modelo de datos del personaje. El botón ahora solo aparece si la bandera es `false` y, al usarse, la cambia a `true`, impidiendo su reutilización.
5.  **Notificaciones Claras y Control Manual:** Se integró el sistema de `toast` para notificar al jugador cada vez que un ítem es desequipado automáticamente. Además, se añadió un botón "Desequipar" en la interfaz de `EquipmentHub` para dar al jugador control manual sobre su armamento.
6.  **Completar el Arsenal:** Se crearon y añadieron al drop de novato las piezas de equipo que faltaban (guantes, hombreras, aretes).

**Lección Aprendida:**
Un sistema de inventario robusto va más allá de simplemente añadir y quitar objetos. Requiere una gestión del ciclo de vida completo del ítem: **saneamiento** de datos guardados, **prevención** de duplicados, **redirección** de excedentes, y la **implementación estricta** de las reglas del juego en el núcleo de la lógica. La **comunicación clara con el jugador** a través de notificaciones y la provisión de **control manual** (como el botón de desequipar) son cruciales para una experiencia de usuario intuitiva y satisfactoria.

---

**Fecha:** 26 de Julio de 2024

**Problema:**
La persistencia de los datos del personaje fallaba con dos errores críticos:
1.  **`FirebaseError: Failed to get document because the client is offline`**: Al intentar cargar o guardar los datos del personaje, la aplicación fallaba, indicando que no tenía conexión a Firebase. Esto se debía a que el código intentaba comunicarse con Firestore desde el entorno del servidor de Next.js durante el renderizado, en lugar de esperar a estar en el navegador del cliente.
2.  **`permission-denied` (Error Anticipado):** El Arquitecto, con su visión estratégica, predijo que incluso solucionando el primer error, nos encontraríamos con un muro. Por defecto, la base de datos de Firestore está bloqueada y no permite ninguna lectura o escritura, lo que habría provocado un error de permiso denegado.
3. **Identidad Rígida:** El nombre del personaje en el juego estaba directamente vinculado y era inalterable desde el nombre de la cuenta de Google del usuario. Esto rompía la inmersión del RPG, ya que el jugador no podía forjar su propia identidad como aventurero. El apodo era editable, pero el nombre principal no.

**Solución:**
Se implementó una solución en tres frentes para establecer una conexión robusta y una identidad personalizable:
1.  **Reforzar el Guardián de Firebase (`src/lib/firebase.ts`):** Se reescribió la función `getFirebaseInstances()` para que fuera un "singleton" consciente del entorno. Ahora, la función comprueba explícitamente si se está ejecutando en el navegador (`typeof window !== 'undefined'`) antes de inicializar Firebase. Esto garantiza que la conexión solo se intente en el cliente, eliminando el error `client is offline`.
2.  **Forjar las Reglas de Seguridad (Acción del Arquitecto):** Siguiendo las directivas del Artífice, el Arquitecto navegó a la Consola de Firebase -> Firestore Database -> Pestaña "Reglas" y reemplazó las reglas por defecto por una que permite la escritura y lectura solo a usuarios autenticados: `allow read, write: if request.auth != null;`. Este paso fue crucial para evitar los errores de `permission-denied`.
3. **Liberar la Identidad del Personaje:** Se refactorizaron los componentes `character-sheet.tsx`, `character-stats.tsx` y `header.tsx`. La lógica de edición (el icono del lápiz y el campo de texto) se movió desde el campo "apodo" al campo "nombre". Ahora, el nombre de la cuenta de Google se usa solo para la autenticación inicial, pero el nombre del aventurero que se muestra y se guarda en Firestore es completamente personalizable por el usuario.

**Lección Aprendida:**
La integración con servicios externos como Firebase en un entorno de Next.js requiere un manejo cuidadoso del ciclo de vida. **La inicialización y las llamadas a la API deben ocurrir exclusivamente en el lado del cliente**, típicamente dentro de un `useEffect` con dependencias vacías o en manejadores de eventos. Además, **el código no es suficiente; la configuración de la plataforma (como las Reglas de Seguridad de Firestore) es igualmente crítica para el éxito de la operación.** Finalmente, la identidad del jugador dentro de un RPG debe ser maleable y estar bajo su control para mantener la inmersión; debe separarse de los datos de autenticación del mundo real.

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

**Fecha:** 17 de Septiembre de 2024

**Problema:**
La Guía de Bienvenida (`welcome-guide.tsx`), tras un intento de refactorización para mejorarla, sufrió una regresión crítica:
1.  **Controles de Navegación Rotos:** Los botones de "siguiente" y "anterior" del carrusel desaparecieron de la vista, impidiendo al usuario navegar por los pasos de la guía.
2.  **Alineación Incorrecta:** El texto dentro de las diapositivas de la guía no se centraba correctamente, rompiendo la composición visual.

**Solución:**
En lugar de intentar parchear la refactorización fallida, se optó por una estrategia de **reversión controlada**.
1.  **Restauración del Componente:** El archivo `welcome-guide.tsx` fue revertido a su estado funcional anterior, eliminando las clases de CSS problemáticas que causaron la regresión. Esto restauró inmediatamente la navegación y la alineación correcta.
2.  **Preservación de la Mejora:** Se conservó la mejora clave que se había implementado correctamente: el botón "Ver Guía de Inicio" en `game-hub.tsx` y la lógica en `rpg-dashboard.tsx` que permite al jugador volver a abrir la guía en cualquier momento.

**Lección Aprendida:**
Ante una regresión causada por una regresión, no siempre es eficiente intentar arreglar el código roto. A veces, la solución más rápida y robusta es **volver a un estado estable conocido** y re-integrar cuidadosamente las nuevas funcionalidades deseadas. La complejidad no intencionada es una forma de deuda técnica; la simplicidad y la funcionalidad probada deben prevalecer. Es preferible tener una función simple que funcione, que una compleja que esté rota.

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
