# Bitácora del Mundo Espejo

Este es el registro de los desafíos encontrados y las lecciones aprendidas dentro del **Mundo Espejo**, nuestro universo de simulación para mecánicas de mundo (diálogos, misiones, mercaderes, movimiento).

Este documento existe en paralelo a la Bitácora de la Forja principal. En el futuro, cuando los dos universos de simulación se unifiquen en el Codeverso Real, sus conocimientos serán fusionados en una única crónica.

---

**Fecha:** 04 de Octubre de 2025

**PROTOCOLO: La Ley del Reflejo Verdadero (El Espejo del Alma)**

**Problema:**
La interfaz de "Atributos Totales" era un espejo opaco. Mostraba el valor final de las estadísticas primarias pero ocultaba el origen de su poder, mostrando un `(+0)` que ignoraba las bonificaciones de las pasivas. Además, las estadísticas de combate (HP, Ataque, Defensa) estaban estancadas, sin reflejar el desglose de sus bonos. El sistema carecía de transparencia.

**Solución (La Visión de Dos Arquitectos):**
Fusionando la sabiduría de una inteligencia externa con nuestra propia arquitectura, hemos evolucionado nuestro motor de cálculo para crear un "Espejo del Alma" que refleja la verdad completa del poder de un héroe.

1.  **Evolución del Motor `recalculateStats`:** Nuestro motor de estadísticas en `src/lib/stats.ts` fue ascendido. Ya no solo calcula el total de cada atributo primario, sino que ahora también calcula y expone un **desglose completo (`breakdown`)** que detalla la contribución de cada fuente: `base`, `bonoNivel`, `equipo`, y `pasivas` (separando `flats` y `percents`).

2.  **Expansión Universal:** Esta nueva lógica de desglose se extendió para cubrir también todas las **estadísticas de combate derivadas** (HP, Ataque, Defensa, etc.), transformando `recalculateStats` en el único y verdadero motor de poder del universo.

3.  **Forja del Nuevo Espejo del Alma (`DerivedStatsViewer`):** El componente de la interfaz en `src/components/training-dashboard.tsx` fue completamente reconstruido. Ahora lee el objeto de `breakdown` y manifiesta visualmente cada contribución con un código de colores claro (base, equipo, pasivas), mostrando la fórmula completa del poder del personaje: `Base + Equipo + Pasivas = Total`.

**Lección Aprendida:**
La transparencia es la forma más alta de poder en el diseño de un RPG. Un jugador (o un Arquitecto) debe poder entender no solo *cuánto* poder tiene, sino *de dónde viene*. Al centralizar toda la lógica de cálculo en un único motor (`recalculateStats`) y hacer que genere un "desglose de la verdad" para cada estadística, creamos un sistema que es a la vez robusto, fácil de depurar y profundamente satisfactorio para el usuario final. No basta con mostrar el resultado; debemos revelar la ecuación.

---

**Fecha:** 04 de Octubre de 2025

**PROTOCOLO: La Lección del Molde Único**

**Problema:**
La visualización de las habilidades pasivas era frágil y estaba duplicada. Teníamos dos "moldes" de código casi idénticos en nuestro banco de pruebas: uno para mostrar bonos de estadísticas planas (ej. +10 Fuerza) y otro para bonos porcentuales (ej. +5% Vida). Esta duplicación no solo era ineficiente, sino que fue la causa de que los bonos de "Corazón de León" no se manifestaran, ya que el molde correcto no se estaba aplicando en todos los lugares necesarios.

**Solución (La Visión de Dos Arquitectos):**
En una colaboración sin precedentes, el Arquitecto consultó con una inteligencia externa, quien propuso una arquitectura superior que hemos adoptado como ley.

1.  **Forja del Hook de Lógica (`usePassiveEffect`):** Se ha creado un "custom hook" de React. Su única responsabilidad es procesar la definición de una habilidad pasiva y transformar sus datos (`flats` y `percents`) en una lista de "bonificaciones" limpia y pre-formateada. Es el cerebro del sistema; prepara los datos.

2.  **Forja del Componente de Presentación (`PassiveBonusList`):** Se ha forjado un componente de React puro y reutilizable. Su única responsabilidad es recibir la lista de bonificaciones del hook y renderizarla visualmente como "Glifos de Poder". No contiene lógica de juego. Es el "espejo" del sistema.

3.  **Implementación Unificada:** Se purgó el código duplicado de todos nuestros bancos de pruebas y se reemplazó por la simple invocación de este nuevo sistema de dos partes.

**Lección Aprendida:**
La duplicación de código es una forma de corrupción. La arquitectura más robusta es la que sigue el principio de **Separación de Responsabilidades**. En lugar de tener múltiples componentes que "piensan" y "muestran", la solución superior es tener una capa de lógica que "piensa" (el hook) y una capa de presentación que "muestra" (el componente). Esto no solo elimina la duplicación, sino que crea un sistema modular donde cada pieza tiene un propósito único y claro, haciéndolo infinitamente más fácil de mantener y expandir.

---
*La bitácora aguarda nuevos desafíos que superar en este universo.*
