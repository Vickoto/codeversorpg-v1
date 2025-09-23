/**
 * @fileOverview El Panel de Controles de Batalla (v14.0 - Vista de Lista).
 * Este componente ahora solo se encarga de mostrar las listas de habilidades y objetos,
 * ya que los botones principales se han atomizado.
 */
'use client';

import type { Personaje, Habilidad, InventoryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Zap, X, Package } from 'lucide-react';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
import { ScrollArea } from '../ui/scroll-area';

type BattleControlsProps = {
    personaje: Personaje | null;
    onSkillSelect: (skillId: string) => void;
    onItemSelect: (item: InventoryItem) => void;
    onFlee: () => void;
    onShowSkills: () => void;
    onShowItems: () => void;
    onBackToMain: () => void;
    currentView: 'main' | 'skills' | 'items' | 'targeting';
};

const SkillList = ({ personaje, onSkillSelect, onBackToMain }: Pick<BattleControlsProps, 'personaje' | 'onSkillSelect' | 'onBackToMain'>) => (
    <div className='flex-grow bg-black/50 rounded-md p-2 relative min-h-0'>
        <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onBackToMain}>
            <X className="h-4 w-4" />
        </Button>
        <ScrollArea className="h-full pr-2">
            <div className='flex flex-wrap gap-2 justify-start'>
                {(personaje?.habilidadesEquipadas || []).map((learnedSkill, index) => {
                    if (!learnedSkill) return null;
                    const skillInfo = ALL_SKILLS_MAP[learnedSkill.habilidadId];
                    if (!skillInfo) return null;
                    return (
                        <Button key={skillInfo.id} className="w-auto justify-start" variant="ghost" onClick={() => onSkillSelect(skillInfo.id)}>
                            <Zap className="mr-2" /> {skillInfo.nombre}
                        </Button>
                    );
                })}
                {(personaje?.habilidadesEquipadas || []).filter(Boolean).length === 0 && (
                    <p className='text-sm text-muted-foreground p-4 text-center w-full'>No tienes habilidades equipadas.</p>
                )}
            </div>
        </ScrollArea>
    </div>
);

const ItemList = ({ personaje, onItemSelect, onBackToMain }: Pick<BattleControlsProps, 'personaje' | 'onItemSelect' | 'onBackToMain'>) => (
     <div className='flex-grow bg-black/50 rounded-md p-2 relative min-h-0'>
        <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={onBackToMain}>
            <X className="h-4 w-4" />
        </Button>
        <ScrollArea className="h-full pr-2">
            <div className='flex flex-wrap gap-2 justify-start'>
                {(personaje?.inventario.consumibles || []).filter(c => c.cantidad > 0).map((item, index) => (
                    <Button key={item.id} className="w-auto justify-start" variant="ghost" onClick={() => onItemSelect(item)}>
                        <Package className="mr-2" /> {item.nombre} (x{item.cantidad})
                    </Button>
                ))}
                {(personaje?.inventario.consumibles || []).filter(c => c.cantidad > 0).length === 0 && (
                    <p className='text-sm text-muted-foreground p-4 text-center w-full'>Bolsa de consumibles vacía.</p>
                )}
            </div>
        </ScrollArea>
    </div>
);

export function BattleControls(props: BattleControlsProps) {
    const { currentView } = props;

    switch (currentView) {
        case 'skills':
            return <SkillList {...props} />;
        case 'items':
            return <ItemList {...props} />;
        default:
            return null;
    }
}
