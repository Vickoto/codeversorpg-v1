/**
 * @fileOverview El Santuario de los Poderes Universales.
 * Este grimorio contiene los planos para todos los bonos pasivos compartidos.
 * Cada bono define su tipo y su curva de progresión.
 * v12.0: Se expanden los valores de los bonos base a 10 niveles para soportar la nueva lógica de progresión.
 */
import type { Habilidad } from "@/lib/types";

export const BONO_FUERZA_PASIVA: Habilidad['bono'] = {
    tipo: 'fuerza',
    valorPorNivel: [2, 3, 4, 5, 6, 7, 8, 9, 11, 13]
};

export const BONO_FUERZA_PASIVA_PRO: Habilidad['bono'] = {
    tipo: 'fuerza',
    valorPorNivel: [15, 17, 20, 23, 26]
};

export const BONO_FUERZA_PASIVA_MAX: Habilidad['bono'] = {
    tipo: 'fuerza',
    valorPorNivel: [30, 35, 40, 45, 50]
};


export const BONO_PROB_ATURDIMIENTO: Habilidad['bono'] = {
    tipo: 'probAturdimientoBono',
    valorPorNivel: [2, 3, 4, 5, 6, 7, 8, 10, 12, 15]
};

export const BONO_DEFENSA_FISICA_PASIVA: Habilidad['bono'] = {
    tipo: 'defensaFisica',
    valorPorNivel: [5, 8, 11, 14, 17, 20, 24, 28, 32, 37]
};

export const BONO_DEFENSA_FISICA_PASIVA_PRO: Habilidad['bono'] = {
    tipo: 'defensaFisica',
    valorPorNivel: [40, 45, 52, 60, 70]
};

export const BONO_DEFENSA_FISICA_PASIVA_MAX: Habilidad['bono'] = {
    tipo: 'defensaFisica',
    valorPorNivel: [75, 85, 95, 110, 130]
};


export const BONO_ENERGIA_PORCENTUAL_PASIVA: Habilidad['bono'] = {
    tipo: 'aumentoEnergiaPorcentual',
    valorPorNivel: ['5%', '8%', '11%', '15%', '20%']
};


export const BONO_FUERZA_VITALIDAD_ULTIMATE: Habilidad['bono'] = {
    tipo: 'fuerza', // Este bono también podría ser dual, pero simplificamos a fuerza por ahora
    valorPorNivel: [5, 8, 11, 15, 20, 25]
};

// --- NUEVOS BONOS UNIVERSALES PARA EL MAGO ---
export const BONO_DAÑO_QUEMADURA_PASIVA: Habilidad['bono'] = {
    tipo: 'dañoQuemaduraPorTurno',
    valorPorNivel: [5, 8, 11, 15, 20, 26]
};

export const BONO_DAÑO_MAGICO_PORCENTUAL_PASIVA: Habilidad['bono'] = {
    tipo: 'bonoDañoMagicoPorcentual',
    valorPorNivel: ['2%', '3%', '4%', '5%', '7%', '9%']
};

export const BONO_AUMENTO_MANA_PORCENTUAL_PASIVA: Habilidad['bono'] = {
    tipo: 'aumentoManaPorcentual',
    valorPorNivel: ['5%', '8%', '11%', '15%', '20%']
};

export const BONO_ESCUDO_PASIVO: Habilidad['bono'] = {
    tipo: 'escudo',
    valorPorNivel: [50, 75, 105, 140, 180, 225]
};

// --- BONO DE ESCUDO PARA GUERRERO ---
export const BONO_ESCUDO_PASIVO_GUERRERO: Habilidad['bono'] = {
    tipo: 'escudo',
    valorPorNivel: [40, 60, 85, 110, 140, 175, 210, 250, 290, 340]
};


// --- BONOS DE CONSTITUCIÓN ---
export const BONO_CONSTITUCION_PASIVA: Habilidad['bono'] = {
    tipo: 'constitucion',
    valorPorNivel: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
};

export const BONO_CONSTITUCION_PASIVA_PRO: Habilidad['bono'] = {
    tipo: 'constitucion',
    valorPorNivel: [12, 14, 16, 18, 21]
};

export const BONO_CONSTITUCION_PASIVA_MAX: Habilidad['bono'] = {
    tipo: 'constitucion',
    valorPorNivel: [25, 29, 33, 38, 45]
};

// --- BONOS DE REGENERACIÓN VITAL (Archivados) ---
export const BONO_REGENERACION_VITAL_PASIVA: Habilidad['bono'] = {
    tipo: 'curacionRegeneracionVitalPorTurno',
    valorPorNivel: [5, 8, 12, 16, 22, 28, 35, 43, 52, 65]
};

export const BONO_REGENERACION_VITAL_PASIVA_PRO: Habilidad['bono'] = {
    tipo: 'curacionRegeneracionVitalPorTurno',
    valorPorNivel: [75, 90, 105, 125, 150]
};

export const BONO_REGENERACION_VITAL_PASIVA_MAX: Habilidad['bono'] = {
    tipo: 'curacionRegeneracionVitalPorTurno',
    valorPorNivel: [170, 190, 215, 240, 270]
};

export const BONO_HP_MAX_PORCENTUAL_PASIVA: Habilidad['bono'] = {
    tipo: 'aumentoHpPorcentual',
    valorPorNivel: [3, 5, 7, 9, 12, 15, 18, 22, 26, 30]
};
export const BONO_HP_MAX_PORCENTUAL_PASIVA_PRO: Habilidad['bono'] = {
    tipo: 'aumentoHpPorcentual',
    valorPorNivel: [35, 40, 45, 50, 55]
};
export const BONO_HP_MAX_PORCENTUAL_PASIVA_MAX: Habilidad['bono'] = {
    tipo: 'aumentoHpPorcentual',
    valorPorNivel: [60, 65, 70, 75, 80]
};


// Este array es solo para asegurar que el sistema conozca estos bonos, no son habilidades aprendibles
export const ALL_SHARED_PASSIVES: any[] = [];
