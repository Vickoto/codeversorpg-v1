
'use client';

import { useState } from 'react';
import type { Personaje } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from './ui/button';
import { LogOut, Pencil, Save } from 'lucide-react';
import { getFirebaseInstances } from '@/lib/firebase';
import { Input } from './ui/input';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { ImageGenerationDialog } from './image-dialog';

type CharacterStatsProps = {
  personaje: Personaje;
  onNameChange: (newName: string) => void;
  onApodoChange: (newApodo: string) => void;
  onAvatarChange: (newUrl: string) => void;
  onBannerChange: (newUrl: string) => void;
};

export function CharacterStats({ personaje, onNameChange, onApodoChange, onAvatarChange, onBannerChange }: CharacterStatsProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(personaje.nombre);
  const [isEditingApodo, setIsEditingApodo] = useState(false);
  const [apodo, setApodo] = useState(personaje.apodo);

  const handleSignOut = () => {
    const { auth } = getFirebaseInstances();
    auth.signOut();
  };

  const handleSaveName = () => {
    onNameChange(name);
    setIsEditingName(false);
  };
  
  const handleSaveApodo = () => {
    onApodoChange(apodo);
    setIsEditingApodo(false);
  };

  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);
  const [isBannerDialogOpen, setIsBannerDialogOpen] = useState(false);

  return (
    <Card className="overflow-hidden bg-black/30 backdrop-blur-sm border-white/10">
      <CardHeader className="p-0 relative h-32 group">
        <Image
          src={personaje.bannerUrl}
          alt="Profile background"
          fill
          className="w-full h-full object-cover"
          data-ai-hint="fantasy landscape"
        />
        <Dialog open={isBannerDialogOpen} onOpenChange={setIsBannerDialogOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Pencil />
                </Button>
            </DialogTrigger>
             <ImageGenerationDialog fileName="banner.png" title="Cambiar Banner" onImageReady={(url) => { onBannerChange(url); setIsBannerDialogOpen(false); }} />
        </Dialog>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
            <div className="relative size-24 group/avatar">
              <Image
                src={personaje.avatarUrl}
                alt={personaje.nombre}
                fill
                className="rounded-full border-4 border-background object-cover"
                data-ai-hint={personaje.imageHint}
              />
               <Dialog open={isAvatarDialogOpen} onOpenChange={setIsAvatarDialogOpen}>
                <DialogTrigger asChild>
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity cursor-pointer">
                        <Pencil className="text-white" />
                    </div>
                </DialogTrigger>
                <ImageGenerationDialog fileName="avatar.png" title="Cambiar Avatar" onImageReady={(url) => { onAvatarChange(url); setIsAvatarDialogOpen(false); }} />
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
            <CardTitle className="text-2xl font-bold">{personaje.nombre}</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsEditingName(true)}>
                <Pencil className="size-4" />
            </Button>
          </div>
        )}
        {isEditingApodo ? (
          <div className="flex items-center gap-2 mt-1">
            <Input 
              value={apodo}
              onChange={(e) => setApodo(e.target.value)}
              className="text-base text-center"
            />
            <Button size="icon" onClick={handleSaveApodo}>
              <Save />
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <CardDescription className="text-base">"{personaje.apodo}"</CardDescription>
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsEditingApodo(true)}>
                <Pencil className="size-3" />
            </Button>
          </div>
        )}
        <div className="flex items-center justify-center gap-2 mt-2">
          <Badge variant="secondary">{personaje.raza}</Badge>
          <Badge variant="secondary">{personaje.clase}</Badge>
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
