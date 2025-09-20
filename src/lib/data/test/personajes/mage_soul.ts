/**
 * @fileOverview El Alma del Mago.
 * Contiene los datos que transforman al Maniquí en un Mago.
 */
import type { Personaje } from '@/lib/types';

export const MAGE_SOUL: Partial<Personaje> = {
    clase: 'Mago',
    nivel: 20,
    xpSiguienteNivel: 3000,
    puntosDisponibles: 20,
    job: { jobId: 'mage', nombreJob: 'Mago', nivelJob: 20, xpJob: 0, xpSiguienteNivelJob: 800, puntosJob: 20 },
    atributos: {
        fuerza: 3, agilidad: 8, destreza: 10, inteligencia: 20,
        vitalidad: 8, constitucion: 6, suerte: 5,
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
    avatarUrl: 'https://picsum.photos/seed/mage-test/400/400',
    imageHint: 'fantasy mage hooded',
};
