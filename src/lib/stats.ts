/**
 * @fileOverview Contiene funciones puras para calcular las estadísticas del personaje.
 */

import type { Personaje, EquipmentItem, RecalculatedStats, EquipmentBonuses } from './types';

export const recalculateStats = (personaje: Personaje): RecalculatedStats => {
      const newPersonaje = JSON.parse(JSON.stringify(personaje));

      const parseStat = (value: string | undefined): number => {
          if (!value) return 0;
          return parseInt(value.toString().replace('+', ''), 10) || 0;
      };
      
      const bonuses: EquipmentBonuses = {
          fuerza: 0, agilidad: 0, destreza: 0, inteligencia: 0, 
          vitalidad: 0, constitucion: 0, suerte: 0, defensaFisica: 0, defensaMagica: 0
      };

      const equipment = Object.values(newPersonaje.equipo).filter(item => item !== null) as EquipmentItem[];
      for (const item of equipment) {
          if (!item || !item.stats) continue;
          for (const [stat, value] of Object.entries(item.stats)) {
              const numericValue = parseStat(value as string);
              const lowerStat = stat.toLowerCase();

              if (lowerStat.includes('fuerza') || lowerStat.includes('str')) bonuses.fuerza += numericValue;
              else if (lowerStat.includes('agilidad') || lowerStat.includes('agi')) bonuses.agilidad += numericValue;
              else if (lowerStat.includes('destreza') || lowerStat.includes('dex')) bonuses.destreza += numericValue;
              else if (lowerStat.includes('inteligencia') || lowerStat.includes('int')) bonuses.inteligencia += numericValue;
              else if (lowerStat.includes('vitalidad') || lowerStat.includes('vit')) bonuses.vitalidad += numericValue;
              else if (lowerStat.includes('constitucion') || lowerStat.includes('con')) bonuses.constitucion += numericValue;
              else if (lowerStat.includes('suerte') || lowerStat.includes('luk')) bonuses.suerte += numericValue;
              else if (lowerStat.includes('defensa')) bonuses.defensaFisica += numericValue;
          }
      }

      const totalAtributos: { [key: string]: number } = {};
      for (const key in newPersonaje.atributos) {
          const attrKey = key as keyof Personaje['atributos'];
          totalAtributos[attrKey] = (newPersonaje.atributos[attrKey] || 0) + (bonuses[attrKey] || 0);
      }
      
      const newStatsDerivadas = { ...newPersonaje.statsDerivadas };

      newStatsDerivadas.hpMax = 80 + (totalAtributos.vitalidad * 10);
      if (newStatsDerivadas.hpActual > newStatsDerivadas.hpMax) {
          newStatsDerivadas.hpActual = newStatsDerivadas.hpMax;
      }
      newStatsDerivadas.manaMax = 40 + (totalAtributos.inteligencia * 5);
      newStatsDerivadas.energiaMax = 90 + (totalAtributos.constitucion * 10);

      newStatsDerivadas.ataqueFisico = 5 + Math.floor(totalAtributos.fuerza * 1.5);
      newStatsDerivadas.ataqueMagico = 5 + Math.floor(totalAtributos.inteligencia * 1.5);
      
      newStatsDerivadas.defensaFisica = Math.floor(totalAtributos.constitucion * 0.5) + bonuses.defensaFisica;
      newStatsDerivadas.defensaMagica = Math.floor(totalAtributos.inteligencia * 0.5);

      newStatsDerivadas.precision = 90 + Math.floor(totalAtributos.destreza * 0.5);
      newStatsDerivadas.evasion = 5 + Math.floor(totalAtributos.agilidad * 0.25);

      newStatsDerivadas.probCritico = 5 + Math.floor(totalAtributos.destreza * 0.3) + Math.floor(totalAtributos.suerte * 0.1);
      newStatsDerivadas.dañoCritico = 150 + Math.floor(totalAtributos.destreza * 0.5);

      newStatsDerivadas.velocidadAtaque = 1.0 + (totalAtributos.agilidad / 100);
      newStatsDerivadas.pasos = 1 + Math.floor(totalAtributos.agilidad / 15);

      return { stats: newStatsDerivadas, bonuses };
  };