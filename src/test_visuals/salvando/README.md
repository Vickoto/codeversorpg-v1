# Manifiesto del Arca Visual

Arquitecto, este es el registro canónico de todos los pergaminos visuales rescatados. Cada archivo aquí contenido ha sido extraído de su universo original (`arena_visual_port` y `crisol_visual`) para su preservación y futura integración en un entorno de pruebas unificado.

## /arena

Contiene los componentes para renderizar la escena de batalla principal.

- **ArenaLayout.tsx:** El lienzo principal. Organiza la posición de los héroes, enemigos y la interfaz.
- **AttackScreen.tsx:** La consola de mando del jugador, con los botones de acción.
- **CharacterCard.tsx:** La tarjeta de identidad de cada combatiente, con su porte dinámico.
- **EffectsHandler.tsx:** El orquestador que invoca los efectos visuales de daño/curación.
- **FloatingNumber.tsx:** El número flotante individual para daño/curación.
- **SkillsWindow.tsx:** El grimorio de habilidades que se muestra en combate.
- **types.ts:** El ADN que define las estructuras de datos para estos componentes visuales.

## /crisol

Contiene los componentes del Heads-Up Display (HUD) de diagnóstico.

- **DiagnosticPanel.tsx:** El panel principal que muestra las estadísticas vitales y de experiencia.
- **LevelUpEffect.tsx:** El efecto visual y sonoro que se activa al subir de nivel.
- **VictoryScreen.tsx:** El modal que aparece al ganar un combate, mostrando las recompensas.
- **VitalBar.tsx:** La barra de estado individual (HP, MP, EXP) con sus animaciones.

## /mounted

- **MountedCreature.tsx:** Un componente especializado que encapsula la lógica visual para renderizar una criatura "montada" o superpuesta sobre otra, resolviendo el bug de posicionamiento (`z-index`) que experimentamos. Su propósito es puramente estético.
