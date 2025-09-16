
'use client';

import { useState } from 'react';
import type { Player } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from './ui/button';
import { useAuth } from './auth-provider';
import { LogOut, Pencil, Save, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { getFirebaseInstances } from '@/lib/firebase';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Textarea } from './ui/textarea';
import { generateImageAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type CharacterStatsProps = {
  player: {
    nombre: string;
    apodo: string;
    raza: string;
    clase: string;
    avatarUrl: string;
    bannerUrl: string;
    imageHint: string;
  };
  onNameChange: (newName: string) => void;
  onAvatarChange: (newUrl: string) => void;
  onBannerChange: (newUrl: string) => void;
};

const ImageGenerationDialog = ({
    title,
    onImageGenerated
} : {
    title: string;
    onImageGenerated: (url: string) => void;
}) => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const { toast } = useToast();

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        const result = await generateImageAction({ prompt });
        if (result.success && result.data) {
            onImageGenerated(result.data.imageUrl);
            toast({ title: '¡Imagen generada!', description: 'Tu nueva imagen ha sido creada.' });
        } else {
            toast({ variant: 'destructive', title: 'Error', description: result.error });
        }
        setIsGenerating(false);
    }

    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>{title}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                    Describe la imagen que quieres generar. La IA la creará en un estilo pixel art.
                </p>
                <Textarea 
                    placeholder="Ej: un guerrero con armadura brillante, un paisaje de fantasía..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cancelar</Button>
                </DialogClose>
                <Button onClick={handleGenerate} disabled={isGenerating}>
                    {isGenerating ? <Loader2 className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                    Generar
                </Button>
            </DialogFooter>
        </DialogContent>
    )
}

export function CharacterStats({ player, onNameChange, onAvatarChange, onBannerChange }: CharacterStatsProps) {
  const { user } = useAuth();
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(player.nombre);

  const handleSignOut = () => {
    const { auth } = getFirebaseInstances();
    auth.signOut();
  };

  const handleSaveName = () => {
    onNameChange(name);
    setIsEditingName(false);
  };
  
  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);
  const [isBannerDialogOpen, setIsBannerDialogOpen] = useState(false);

  return (
    <Card className="overflow-hidden bg-black/30 backdrop-blur-sm border-white/10">
      <CardHeader className="p-0 relative h-32 group">
        <Image
          src={player.bannerUrl}
          alt="Profile background"
          fill
          className="object-cover"
          data-ai-hint="fantasy landscape"
        />
        <Dialog open={isBannerDialogOpen} onOpenChange={setIsBannerDialogOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Pencil />
                </Button>
            </DialogTrigger>
             <ImageGenerationDialog title="Cambiar Banner" onImageGenerated={(url) => { onBannerChange(url); setIsBannerDialogOpen(false); }} />
        </Dialog>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
            <div className="relative size-24 group/avatar">
              <Image
                src={user?.photoURL || player.avatarUrl}
                alt={user?.displayName || player.nombre}
                fill
                className="rounded-full border-4 border-background object-cover"
                data-ai-hint={player.imageHint}
              />
               <Dialog open={isAvatarDialogOpen} onOpenChange={setIsAvatarDialogOpen}>
                <DialogTrigger asChild>
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity cursor-pointer">
                        <Pencil className="text-white" />
                    </div>
                </DialogTrigger>
                <ImageGenerationDialog title="Cambiar Avatar" onImageGenerated={(url) => { onAvatarChange(url); setIsAvatarDialogOpen(false); }} />
               </Dialog>
            </div>
        </div>
      </CardHeader>
      <CardContent className="text-center pt-16 px-6 pb-6">
        {isEditingName ? (
            <div className="flex items-center gap-2">
              <Input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-2xl font-bold text-center"
              />
              <Button size="icon" onClick={handleSaveName}>
                <Save />
              </Button>
            </div>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <CardTitle className="text-2xl font-bold">{name}</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsEditingName(true)}>
                <Pencil className="size-4" />
            </Button>
          </div>
        )}
        <CardDescription className="text-base">"{player.apodo}"</CardDescription>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Badge variant="secondary">{player.raza}</Badge>
          <Badge variant="secondary">{player.clase}</Badge>
        </div>
        <div className="flex gap-2 mt-4 justify-center">
            <Button variant="outline" size="icon" onClick={handleSignOut} title="Cerrar Sesión">
                <LogOut />
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
