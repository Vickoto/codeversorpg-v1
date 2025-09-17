
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const storyText = `En tu mundo, eras un estudiante, un iniciado en los lenguajes arcanos de la programación. Una noche, mientras descifrabas un fragmento de código antiguo y olvidado, una anomalía... una rutina que no debería existir... se ejecutó. La pantalla de tu monitor se convirtió en un vórtice de luz cegadora y fuiste arrancado de tu realidad.

Despiertas en Aethel-Code, un mundo tejido con la lógica pura de la programación, bajo un cielo de circuitos estelares. Este es el corazón del Codeverso. Aquí, el 'maná' es memoria, los 'hechizos' son funciones y los 'bugs' son monstruos tangibles que corrompen la tierra.

Ante ti aparece la Princesa Elara, la última de la línea real, quien te explica que ejecutaste el Ritual de Invocación Ancestral. Has sido llamado como "El Usuario", el héroe de la profecía, el único que puede leer y reescribir el 'Código Fuente' de su mundo.

El reino está al borde del colapso. Un ser de pura entropía, el Dark Lord, junto a su generala, la retorcida Lady Bug (una antigua heroína corrompida), están extendiendo "El Gran Desbordamiento de Nulos", una plaga que borra la existencia y convierte todo en un vacío sin retorno.

Tu misión, como "Usuario", es dominar las artes de este mundo, reunir a los 'Fragmentos del Compilador Legendario' y enfrentarte al Dark Lord para restaurar el equilibrio en el Codeverso. Tu aventura para salvar un mundo digital acaba de comenzar.`;

const whisperText = "...Héroe... ¿puedes oírme...? Te necesitamos... El Codeverso te necesita... Ven...";

type GameIntroductionProps = {
  onIntroComplete: () => void;
};

export function GameIntroduction({ onIntroComplete }: GameIntroductionProps) {
  const [stage, setStage] = useState<'story' | 'whisper' | 'done'>('story');
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (stage === 'story') {
      if (displayedText.length < storyText.length) {
        const timeoutId = setTimeout(() => {
          setDisplayedText(storyText.substring(0, displayedText.length + 1));
        }, 25);
        return () => clearTimeout(timeoutId);
      } else {
        setIsTyping(false);
      }
    } else if (stage === 'whisper') {
        if (displayedText.length < whisperText.length) {
            const timeoutId = setTimeout(() => {
                setDisplayedText(whisperText.substring(0, displayedText.length + 1));
            }, 80);
            return () => clearTimeout(timeoutId);
        } else {
            setIsTyping(false);
        }
    }
  }, [displayedText, stage]);

  const handleFastForward = () => {
    setDisplayedText(stage === 'story' ? storyText : whisperText);
    setIsTyping(false);
  };

  const handleNextStage = () => {
    if (stage === 'story') {
      setStage('whisper');
      setDisplayedText('');
      setIsTyping(true);
    } else if (stage === 'whisper') {
      onIntroComplete();
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center p-8">
      <AnimatePresence mode="wait">
        {stage === 'story' && (
          <motion.div
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-4xl text-center"
          >
            <h1 className="text-4xl font-bold text-glow-primary mb-8">El Nacimiento del Codeverso</h1>
            <div className="text-lg text-left whitespace-pre-wrap font-mono h-[50vh] overflow-y-auto p-4 border border-primary/20 rounded-lg bg-black/30 backdrop-blur-sm">
              {displayedText}
              {isTyping && <span className="animate-ping">_</span>}
            </div>
            <div className="mt-8 flex justify-center gap-4">
              <Button variant="outline" onClick={onIntroComplete}>Omitir</Button>
              {isTyping ? (
                <Button onClick={handleFastForward}>Adelantar</Button>
              ) : (
                <Button onClick={handleNextStage}>Continuar</Button>
              )}
            </div>
          </motion.div>
        )}
        {stage === 'whisper' && (
          <motion.div
            key="whisper"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <p className="text-4xl italic text-primary/50 font-serif">
              {displayedText}
              {isTyping && <span className="animate-ping">_</span>}
            </p>
            {!isTyping && (
                <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 1}}>
                    <Button className="mt-12" onClick={handleNextStage}>Despertar</Button>
                </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
