/**
 * @fileOverview El Alma del Guerrero.
 * Contiene los datos que transforman al Maniquí en un Guerrero.
 */
import type { Personaje } from '@/lib/types';

export const WARRIOR_SOUL: Partial<Personaje> = {
    clase: 'Guerrero',
    nivel: 20,
    xpSiguienteNivel: 3000,
    puntosDisponibles: 20,
    job: { jobId: 'warrior', nombreJob: 'Guerrero', nivelJob: 20, xpJob: 0, xpSiguienteNivelJob: 800, puntosJob: 20 },
    atributos: {
        fuerza: 15, agilidad: 7, destreza: 8, inteligencia: 3,
        vitalidad: 12, constitucion: 10, suerte: 5,
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
    avatarUrl: 'https://picsum.photos/seed/warrior-test/400/400',
    imageHint: 'armored knight fantasy',
};
