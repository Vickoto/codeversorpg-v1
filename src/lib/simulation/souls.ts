// src/lib/simulation/souls.ts
export interface Alma {
  id: string;
  nombre: string;
  descripcion: string;
  nivelJob: number;
  expJob: number;
  habilidadesActivas: string[];
  habilidadesPasivas: string[];
}

export const almasDisponibles: Alma[] = [
  {
    id: "warrior",
    nombre: "Alma del Guerrero",
    descripcion: "Fuerza y defensa equilibradas. Dominio del combate cuerpo a cuerpo.",
    nivelJob: 1,
    expJob: 0,
    habilidadesActivas: ["golpe_fuerte", "grito_de_guerra"],
    habilidadesPasivas: ["resistencia_fisica"],
  },
  {
    id: "mage",
    nombre: "Alma del Mago",
    descripcion: "Dominio de la energía arcana. Alto poder mágico, baja defensa.",
    nivelJob: 1,
    expJob: 0,
    habilidadesActivas: ["bola_de_fuego", "rayo_arcano"],
    habilidadesPasivas: ["sabiduria_arcana"],
  },
];
