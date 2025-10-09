/**
 * @fileOverview Servidor de desarrollo para flujos de Genkit.
 * Se ha purgado para eliminar la dependencia de `dotenv`.
 */

import { genkit, FullstackOptions, } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import { firebase } from '@genkit-ai/firebase';

import * as z from 'zod';

import { DIAGNOSE_PLANT_FLOW_NAME } from './flows/diagnose-plant-flow';
import { GENERATE_CHALLENGE_MOOD_FLOW_NAME } from './flows/generate-challange-mood';
import { GENERATE_IMAGE_FLOW_NAME } from './flows/generate-image-flow';


const fstackOptions: FullstackOptions = {
    // La dirección del frontend para la política de CORS
    cors: {
      origin: '*', // O especifica los orígenes permitidos
    },
};


export default genkit({
    plugins: [
        firebase(fstackOptions),
        googleAI(),
    ],
    flows: [
        DIAGNOSE_PLANT_FLOW_NAME,
        GENERATE_CHALLENGE_MOOD_FLOW_NAME,
        GENERATE_IMAGE_FLOW_NAME,
    ],
    // Habilitar la reflexión de la API para la UI del desarrollador
    enableDevUi: true,
});
