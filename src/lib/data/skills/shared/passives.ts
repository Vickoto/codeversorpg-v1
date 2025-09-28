/**
 * @fileOverview El Santuario de los Poderes Universales.
 * Este grimorio contiene los planos para todos los bonos pasivos compartidos.
 * Cada bono define su tipo y su curva de progresión.
 */
import type { Habilidad } from "@/lib/types";

export const BONO_FUERZA_PASIVA: Habilidad['bono'] = {
    tipo: 'fuerza',
    valorPorNivel: [2, 3, 4, 5, 6, 7, 8, 9, 11, 13]
};

export const BONO_PROB_ATURDIMIENTO: Habilidad['bono'] = {
    tipo: 'probAturdimientoBono',
    valorPorNivel: ['2%', '4%', '6%', '8%', '10%']
};

export const BONO_DEFENSA_FISICA_PASIVA: Habilidad['bono'] = {
    tipo: 'defensaFisica',
    valorPorNivel: [5, 8, 11, 14, 17, 20, 24, 28, 32, 37]
};

export const BONO_ENERGIA_PORCENTUAL_PASIVA: Habilidad['bono'] = {
    tipo: 'aumentoEnergiaPorcentual',
    valorPorNivel: ['5%', '8%', '11%', '15%', '20%']
};


export const BONO_FUERZA_VITALIDAD_ULTIMATE: Habilidad['bono'] = {
    tipo: 'fuerza', // Este bono también podría ser dual, pero simplificamos a fuerza por ahora
    valorPorNivel: [5, 8, 11, 15, 20, 25]
};

// Este array es solo para asegurar que el sistema conozca estos bonos, no son habilidades aprendibles
export const ALL_SHARED_PASSIVES: any[] = [];

    