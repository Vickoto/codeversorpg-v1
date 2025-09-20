/**
 * @fileOverview El Alma del Novato.
 * Contiene los datos que transforman al Maniquí en un Novato.
 */
import type { Personaje } from '@/lib/types';

export const NOVICE_SOUL: Partial<Personaje> = {
    clase: 'Novato',
    nivel: 22,
    xpSiguienteNivel: 3000,
    puntosDisponibles: 22,
    job: { jobId: 'novice', nombreJob: 'Novato', nivelJob: 22, xpJob: 0, xpSiguienteNivelJob: 950, puntosJob: 22 },
    atributos: {
        fuerza: 5, agilidad: 5, destreza: 5, inteligencia: 5,
        vitalidad: 5, constitucion: 5, suerte: 5,
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
    avatarUrl: 'https://picsum.photos/seed/novice-test/400/400',
    imageHint: 'hooded fantasy character',
};
