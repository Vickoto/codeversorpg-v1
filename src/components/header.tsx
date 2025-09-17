

'use client';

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
import { BookOpen, LogOut, Shield, Swords, Gamepad2, Settings, UserCircle, Home, LayoutDashboard, Backpack, Bot } from 'lucide-react';
import Image from 'next/image';
import { CharacterStats } from './character-stats';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import type { Personaje } from '@/lib/types';

type HeaderProps = {
  personaje: Personaje;
  onNameChange: (newName: string) => void;
  onApodoChange: (newApodo: string) => void;
  onAvatarChange: (newUrl: string) => void;
  onBannerChange: (newUrl: string) => void;
};


export function Header({ personaje, onNameChange, onApodoChange, onAvatarChange, onBannerChange }: HeaderProps) {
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
                                src={personaje.avatarUrl}
                                alt={personaje.nombre}
                                width={32}
                                height={32}
                                className="rounded-full border-2 border-primary"
                            />
                            <span className="font-bold text-glow-primary">{personaje.nombre}</span>
                        </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Perfil del Personaje</DialogTitle>
                        </DialogHeader>
                         <CharacterStats 
                            personaje={personaje} 
                            onNameChange={onNameChange}
                            onApodoChange={onApodoChange}
                            onAvatarChange={onAvatarChange}
                            onBannerChange={onBannerChange}
                         />
                    </DialogContent>
                </Dialog>

                <MenubarMenu>
                    <MenubarTrigger><Home className="mr-2"/></MenubarTrigger>
                    <MenubarContent>
                        <Link href="/hub">
                            <MenubarItem><LayoutDashboard className="mr-2"/>Hub de Aventura</MenubarItem>
                        </Link>
                        <Link href="/">
                            <MenubarItem><Swords className="mr-2"/>Arena de Combate</MenubarItem>
                        </Link>
                         <Link href="/training">
                            <MenubarItem><Bot className="mr-2"/>Arena de Entrenamiento</MenubarItem>
                        </Link>
                    </MenubarContent>
                </MenubarMenu>

                <MenubarMenu>
                    <MenubarTrigger><UserCircle className="mr-2"/></MenubarTrigger>
                    <MenubarContent>
                         <Link href="/character">
                            <MenubarItem><UserCircle className="mr-2"/>Hoja de Personaje</MenubarItem>
                         </Link>
                         <Link href="/equipment">
                            <MenubarItem><Shield className="mr-2"/>Equipamiento</MenubarItem>
                         </Link>
                         <Link href="/inventory">
                            <MenubarItem><Backpack className="mr-2"/>Inventario</MenubarItem>
                         </Link>
                        <MenubarItem><BookOpen className="mr-2"/>Libro de Misiones</MenubarItem>
                        <MenubarItem><Swords className="mr-2"/>Árbol de Habilidades</MenubarItem>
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
