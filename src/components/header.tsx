
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
    Menubar, 
    MenubarContent, 
    MenubarItem, 
    MenubarMenu, 
    MenubarSeparator, 
    MenubarTrigger,
} from "@/components/ui/menubar"
import { useAuth } from './auth-provider';
import { getFirebaseInstances } from '@/lib/firebase';
import { BookOpen, LogOut, Shield, Swords, Gamepad2, Settings, UserCircle, Home } from 'lucide-react';
import Image from 'next/image';
import { CharacterStats } from './character-stats';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

type HeaderProps = {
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


export function Header({ player, onNameChange, onAvatarChange, onBannerChange }: HeaderProps) {
  const { user } = useAuth();

  const handleSignOut = () => {
    const { auth } = getFirebaseInstances();
    auth.signOut();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
            <Menubar className="border-none bg-transparent shadow-none">
                <Dialog>
                    <DialogTrigger asChild>
                        <div className="flex items-center gap-2 cursor-pointer mr-6">
                            <Image
                                src={player.avatarUrl}
                                alt={player.nombre}
                                width={32}
                                height={32}
                                className="rounded-full border-2 border-primary"
                            />
                            <span className="font-bold text-glow-primary">{player.nombre}</span>
                        </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Perfil del Personaje</DialogTitle>
                        </DialogHeader>
                         <CharacterStats 
                            player={player} 
                            onNameChange={onNameChange}
                            onAvatarChange={onAvatarChange}
                            onBannerChange={onBannerChange}
                         />
                    </DialogContent>
                </Dialog>

                <MenubarMenu>
                    <MenubarTrigger><Home className="mr-2"/></MenubarTrigger>
                    <MenubarContent>
                        <Link href="/" legacyBehavior passHref>
                            <MenubarItem><Swords className="mr-2"/>Arena de Combate</MenubarItem>
                        </Link>
                    </MenubarContent>
                </MenubarMenu>

                <MenubarMenu>
                    <MenubarTrigger><UserCircle className="mr-2"/></MenubarTrigger>
                    <MenubarContent>
                         <Link href="/character" legacyBehavior passHref>
                            <MenubarItem><UserCircle className="mr-2"/>Hoja de Personaje</MenubarItem>
                         </Link>
                        <MenubarItem><BookOpen className="mr-2"/>Inventario</MenubarItem>
                        <MenubarItem><Swords className="mr-2"/>Libro de Misiones</MenubarItem>
                        <MenubarItem><Shield className="mr-2"/>Árbol de Habilidades</MenubarItem>
                    </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                    <MenubarTrigger><Gamepad2 className="mr-2"/></MenubarTrigger>
                    <MenubarContent>
                        <MenubarItem><Settings className="mr-2" /></MenubarItem>
                        <MenubarSeparator />
                        <MenubarItem onClick={handleSignOut}><LogOut className="mr-2"/>Cerrar Sesión</MenubarItem>
                    </MenubarContent>
                </MenubarMenu>
            </Menubar>
        </div>
    </header>
  );
}
