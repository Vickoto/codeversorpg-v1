'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { BrainCircuit, Loader2 } from 'lucide-react';
import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';
import { generateEncounter } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  difficulty: z.string().min(1, 'Difficulty is required.'),
  currentLevel: z.coerce.number().min(1, 'Level must be at least 1.').max(100),
  areaType: z.string().min(1, 'Area is required.'),
});

type EncounterGeneratorProps = {
  onEncounterGenerated: (encounter: GenerateChallangeMoodOutput) => void;
};

export function EncounterGenerator({ onEncounterGenerated }: EncounterGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      difficulty: 'easy',
      currentLevel: 1,
      areaType: 'forest',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsGenerating(true);
    const result = await generateEncounter(values);
    if (result.success && result.data) {
      onEncounterGenerated(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error de la IA',
        description: result.error || 'No se pudo generar el encuentro.',
      });
      setIsGenerating(false); // Reset on error
    }
    // No reseteamos isGenerating a false en caso de éxito porque la página redirigirá.
  }

  return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <Button type="submit" disabled={isGenerating} className="w-full">
            {isGenerating ? (
                <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generando...
                </>
            ) : (
                <>
                <BrainCircuit className="mr-2" />
                Generar Encuentro Aleatorio
                </>
            )}
            </Button>
        </form>
      </Form>
  );
}
