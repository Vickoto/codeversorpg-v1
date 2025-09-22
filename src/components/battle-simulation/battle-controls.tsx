/**
 * @fileOverview El Panel de Controles de Batalla (v12.0).
 * Re-forjado basado en la arquitectura del Grimorio para asegurar un layout
 * 100% fluido y adaptable. Se restaura la lógica `flex-wrap` correcta.
 */
'use client';

import type { Personaje, Habilidad, InventoryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Swords, Zap, Shield, Sparkles, X, DoorOpen, Package } from 'lucide-react';
import { ALL_SKILLS_MAP } from '@/lib/data/skills';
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

const MainActions = ({ onSkillSelect, onShowSkills, onShowItems, onFlee }: Pick<BattleControlsProps, 'onSkillSelect' | 'onShowSkills' | 'onShowItems' | 'onFlee'>) => (
    <div className='w-full md:w-36 md:flex-shrink-0'>
        <div className='flex flex-row flex-wrap md:flex-col gap-1'>
            <Button className="flex-grow md:w-full md:justify-start" variant="ghost" onClick={() => onSkillSelect('skill-novice-first-steps')}>
                <Swords /> <span className="ml-2">Ataque Básico</span>
            </Button>
            <Button className="flex-grow md:w-full md:justify-start" variant="ghost" onClick={onShowSkills}>
                <Sparkles /> <span className="ml-2">Habilidades</span>
            </Button>
            <Button className="flex-grow md:w-full md:justify-start" variant="ghost" onClick={onShowItems}>
                <Package /> <span className="ml-2">Objetos</span>
            </Button>
            <Button className="flex-grow md:w-full md:justify-start" variant="ghost" onClick={onFlee}>
                <DoorOpen /> <span className="ml-2">Huir</span>
            </Button>
        </div>
    </div>
);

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

    const renderContent = () => {
        switch (currentView) {
            case 'skills':
                return <SkillList {...props} />;
            case 'items':
                return <ItemList {...props} />;
            case 'main':
            default:
                return null;
        }
    };

    return (
        <div className="flex-grow flex flex-col md:flex-row gap-2 min-h-[120px]">
            <MainActions {...props} />
            {renderContent()}
        </div>
    );
}
