/**
 * @fileOverview El Papiro del Camino del Codeverso.
 * Contiene la hoja de ruta maestra del proyecto, con un sistema de estado dinámico
 * para rastrear nuestro progreso.
 * v2.0: Se añaden las funciones de gestión `updateTaskState` y `getRoadmapSummary`.
 */

export type TaskState = 'pendiente' | 'en progreso' | 'completado';

export interface RoadmapTask {
  id: string;
  fase: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  estado: TaskState;
}

export let roadmap: RoadmapTask[] = [
  // --- FASE I – EL CRISOL DE PRUEBAS ---
  {
    id: 'crisol-purge-xp',
    fase: 'FASE I – EL CRISOL DE PRUEBAS',
    categoria: 'Núcleo Lógico',
    nombre: 'Purga de xpMaestría por uso',
    descripcion: 'Eliminar el sistema de ganancia de experiencia de habilidades por uso.',
    estado: 'completado',
  },
  {
    id: 'crisol-agility-turn',
    fase: 'FASE I – EL CRISOL DE PRUEBAS',
    categoria: 'Núcleo Lógico',
    nombre: 'Determinación de Turno por Agilidad',
    descripcion: 'Implementar que el combatiente con mayor Agilidad ataque primero.',
    estado: 'en progreso',
  },
  {
    id: 'crisol-enemy-ai',
    fase: 'FASE I – EL CRISOL DE PRUEBAS',
    categoria: 'Núcleo Lógico',
    nombre: 'IA del Enemigo Básica',
    descripcion: 'Dotar a los enemigos de una lógica simple para seleccionar y usar sus habilidades.',
    estado: 'pendiente',
  },
  {
    id: 'crisol-dice-of-destiny',
    fase: 'FASE I – EL CRISOL DE PRUEBAS',
    categoria: 'Núcleo Lógico',
    nombre: 'Dado del Destino (Críticos y Fallos)',
    descripcion: 'Implementar la tirada de ataque que determina el resultado de cada golpe.',
    estado: 'pendiente',
  },
  {
    id: 'crisol-final-verdict',
    fase: 'FASE I – EL CRISOL DE PRUEBAS',
    categoria: 'Núcleo Lógico',
    nombre: 'Veredicto Final (Pantallas de Resultado)',
    descripcion: 'Crear las pantallas de Victoria y Derrota con sus consecuencias.',
    estado: 'pendiente',
  },
  {
    id: 'crisol-boss-phases',
    fase: 'FASE I – EL CRISOL DE PRUEBAS',
    categoria: 'Núcleo Lógico',
    nombre: 'Fases de Jefes',
    descripcion: 'Permitir que los jefes cambien su comportamiento al alcanzar umbrales de vida.',
    estado: 'pendiente',
  },
  {
    id: 'crisol-vulnerability-engine',
    fase: 'FASE I – EL CRISOL DE PRUEBAS',
    categoria: 'Núcleo Lógico',
    nombre: 'Motor de Vulnerabilidad',
    descripcion: 'Implementar la lógica para que el estado "Vulnerable" aumente el daño recibido.',
    estado: 'pendiente',
  },
  
  // --- FASE II – LA SENDA DEL ERUDITO ---
  {
    id: 'scholar-refound-skills',
    fase: 'FASE II – LA SENDA DEL ERUDITO',
    categoria: 'Sistema de Progresión',
    nombre: 'Refundar Sistema de Skills (Job Points)',
    descripcion: 'Migrar la mejora de habilidades a un sistema basado exclusivamente en Puntos de Job (PJ).',
    estado: 'en progreso',
  },
  {
    id: 'scholar-adapt-academy',
    fase: 'FASE II – LA SENDA DEL ERUDITO',
    categoria: 'Interfaz de Usuario',
    nombre: 'Adaptar SkillAcademy',
    descripcion: 'Modificar la interfaz de la Academia de Habilidades para que refleje el gasto de PJ.',
    estado: 'pendiente',
  },
  {
    id: 'scholar-refactor-skill-logic',
    fase: 'FASE II – LA SENDA DEL ERUDITO',
    categoria: 'Arquitectura',
    nombre: 'Reestructurar useSkillLogic.ts',
    descripcion: 'Alinear el hook de lógica de habilidades con el nuevo sistema de progresión por PJ.',
    estado: 'pendiente',
  },

  // --- FASE III – EL MUNDO REAL ---
  {
    id: 'world-npcs-shops',
    fase: 'FASE III – EL MUNDO REAL',
    categoria: 'Construcción de Mundo',
    nombre: 'PNJs, Diálogos y Tiendas',
    descripcion: 'Implementar las interacciones básicas del mundo persistente.',
    estado: 'pendiente',
  },
  {
    id: 'world-travel-system',
    fase: 'FASE III – EL MUNDO REAL',
    categoria: 'Mecánicas de Juego',
    nombre: 'Sistema de Viaje por el Mapa',
    descripcion: 'Crear el mapa del mundo y el sistema de movimiento entre zonas.',
    estado: 'pendiente',
  },
  {
    id: 'world-db-connection',
    fase: 'FASE III – EL MUNDO REAL',
    categoria: 'Infraestructura',
    nombre: 'Conexión Firestore + R2',
    descripcion: 'Conectar el juego principal a la base de datos y al almacenamiento en la nube.',
    estado: 'pendiente',
  },

  // --- FASE IV – JUEGO AVANZADO ---
  {
    id: 'advanced-pvp',
    fase: 'FASE IV – JUEGO AVANZADO',
    categoria: 'Sistemas a Largo Plazo',
    nombre: 'Arena de Ecos (PvP asíncrono)',
    descripcion: 'Construir la arena para combates contra "sombras" de otros jugadores.',
    estado: 'pendiente',
  },
  {
    id: 'advanced-nemesis',
    fase: 'FASE IV – JUEGO AVANZADO',
    categoria: 'Sistemas a Largo Plazo',
    nombre: 'Sistema de Némesis',
    descripcion: 'Crear un sistema de rivales persistentes que evolucionan.',
    estado: 'pendiente',
  },
  {
    id: 'advanced-procedural-dungeon',
    fase: 'FASE IV – JUEGO AVANZADO',
    categoria: 'Sistemas a Largo Plazo',
    nombre: 'Abismo del Algoritmo (Mazmorra procedural)',
    descripcion: 'Diseñar una mazmorra infinita generada proceduralmente.',
    estado: 'pendiente',
  },
  {
    id: 'advanced-pets',
    fase: 'FASE IV – JUEGO AVANZADO',
    categoria: 'Sistemas a Largo Plazo',
    nombre: 'Mascotas de Código',
    descripcion: 'Diseñar el sistema de compañeros coleccionables basados en conceptos de programación.',
    estado: 'pendiente',
  },
  {
    id: 'advanced-mercenaries',
    fase: 'FASE IV – JUEGO AVANZADO',
    categoria: 'Sistemas a Largo Plazo',
    nombre: 'Sistema de Mercenarios',
    descripcion: 'Implementar la capacidad de contratar NPCs para que te ayuden en tu aventura.',
    estado: 'pendiente',
  },

  // --- FASE V – EXPANSIONES Y UNIVERSO ---
  {
    id: 'universe-class-evolution',
    fase: 'FASE V – EXPANSIONES Y UNIVERSO',
    categoria: 'Diseño de Juego',
    nombre: 'Especializaciones de Clase (Segunda Clase)',
    descripcion: 'Diseñar las evoluciones de clase (ej. Guerrero -> Paladín).',
    estado: 'pendiente',
  },
  {
    id: 'universe-races',
    fase: 'FASE V – EXPANSIONES Y UNIVERSO',
    categoria: 'Construcción de Mundo',
    nombre: 'Razas y Zonas de Inicio Únicas',
    descripcion: 'Implementar las diferentes razas y sus narrativas de origen.',
    estado: 'pendiente',
  },
  {
    id: 'universe-guilds',
    fase: 'FASE V – EXPANSIONES Y UNIVERSO',
    categoria: 'Mecánicas de Juego',
    nombre: 'Gremio de Aventureros',
    descripcion: 'Implementar el sistema de misiones de gremio, rangos y reputación.',
    estado: 'pendiente',
  },
  {
    id: 'universe-narrative-architecture',
    fase: 'FASE V – EXPANSIONES Y UNIVERSO',
    categoria: 'Arquitectura',
    nombre: 'Arquitectura Narrativa Modular',
    descripcion: 'Continuar la construcción de la historia siguiendo el principio de "Cajas Rusas".',
    estado: 'pendiente',
  },
  {
    id: 'universe-art-protocol',
    fase: 'FASE V – EXPANSIONES Y UNIVERSO',
    categoria: 'Diseño Visual',
    nombre: 'Arsenal Visual Canónico',
    descripcion: 'Seguir el protocolo de colaboración para todo el arte del juego.',
    estado: 'pendiente',
  },
  {
    id: 'universe-migration-protocol',
    fase: 'FASE V – EXPANSIONES Y UNIVERSO',
    categoria: 'Arquitectura',
    nombre: 'Protocolo de Migración al Mundo Real',
    descripcion: 'Re-forjar la lógica de simulación para que sea asíncrona antes de moverla al juego real.',
    estado: 'en progreso',
  },
  {
    id: 'universe-geometry-minigame',
    fase: 'FASE V – EXPANSIONES Y UNIVERSO',
    categoria: 'Nuevas Mecánicas',
    nombre: 'Minijuego de Geometría',
    descripcion: 'Construir "El Taller del Geómetra Rúnico" con integración de GeoGebra.',
    estado: 'pendiente',
  },
];

/**
 * Actualiza el estado de una tarea en la hoja de ruta y muestra el progreso.
 * @param id - El ID de la tarea a actualizar.
 * @param nuevoEstado - El nuevo estado de la tarea.
 * @returns El roadmap actualizado.
 */
export function updateTaskState(id: string, nuevoEstado: TaskState): RoadmapTask[] {
  const taskIndex = roadmap.findIndex(task => task.id === id);
  if (taskIndex > -1) {
    roadmap[taskIndex].estado = nuevoEstado;
    console.log(`[Forja] Estado de la tarea "${roadmap[taskIndex].nombre}" actualizado a: ${nuevoEstado}`);
    
    // Imprimir el resumen después de cada actualización
    const summary = getProgressSummary();
    console.log(`[Forja] ${summary.summaryString}`);

  } else {
    console.warn(`[Forja] No se encontró la tarea con ID: ${id}`);
  }
  return roadmap;
}

/**
 * Devuelve un resumen del progreso actual del proyecto.
 */
export function getProgressSummary() {
  const totalTareas = roadmap.length;
  const tareasCompletadas = roadmap.filter(task => task.estado === 'completado').length;
  const porcentajeProgreso = totalTareas > 0 ? Math.round((tareasCompletadas / totalTareas) * 100) : 0;

  const barLength = 20;
  const filledLength = Math.round(barLength * (porcentajeProgreso / 100));
  const emptyLength = barLength - filledLength;
  const visualBar = `[${'#'.repeat(filledLength)}${'-'.repeat(emptyLength)}]`;

  const summaryString = `Progreso global: ${visualBar} ${porcentajeProgreso}% (${tareasCompletadas}/${totalTareas} completadas)`;

  return {
    totalTareas,
    tareasCompletadas,
    porcentajeProgreso,
    summaryString
  };
}
