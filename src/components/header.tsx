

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
import { Bot, BookOpen, LogOut, Shield, Swords, Gamepad2, Settings, UserCircle, Home, LayoutDashboard, Backpack } from 'lucide-react';
import Image from 'next/image';
import { CharacterStats } from './character-stats';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import type { Personaje } from '@/lib/types';
import { Button } from './ui/button';

type HeaderProps = {
  personaje: Personaje;
  onNameChange: (newName: string) => void;
  onApodoChange: (newApodo: string) => void;
  onAvatarChange: (newUrl: string) => void;
  onBannerChange: (newUrl: string) => void;
  isTrainingMode?: boolean;
};


export function Header({ personaje, onNameChange, onApodoChange, onAvatarChange, onBannerChange, isTrainingMode }: HeaderProps) {
  const { user } = useAuth();

  const handleSignOut = () => {
    const { auth } = getFirebaseInstances();
    auth.signOut();
  };

  const inventoryLink = isTrainingMode ? "/training/inventory" : "/inventory";
  const equipmentLink = isTrainingMode ? "/training/equipment" : "/equipment";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
             <Dialog>
                <DialogTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 cursor-pointer mr-2 md:mr-6 p-1 h-auto">
                        <Image
                            src={personaje.avatarUrl}
                            alt={personaje.nombre}
                            width={32}
                            height={32}
                            className="rounded-full border-2 border-primary"
                        />
                        <span className="font-bold text-glow-primary hidden md:inline">{personaje.nombre}</span>
                    </Button>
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

            <Menubar className="border-none bg-transparent shadow-none p-0">
                <MenubarMenu>
                    <MenubarTrigger className="p-2"><Home/></MenubarTrigger>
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
                    <MenubarTrigger className="p-2"><UserCircle/></MenubarTrigger>
                    <MenubarContent>
                         <Link href="/character">
                            <MenubarItem><UserCircle className="mr-2"/>Hoja de Personaje</MenubarItem>
                         </Link>
                         <Link href={equipmentLink}>
                            <MenubarItem><Shield className="mr-2"/>Equipamiento</MenubarItem>
                         </Link>
                         <Link href={inventoryLink}>
                            <MenubarItem><Backpack className="mr-2"/>Inventario</MenubarItem>
                         </Link>
                        <MenubarItem><BookOpen className="mr-2"/>Libro de Misiones</MenubarItem>
                        <MenubarItem><Swords className="mr-2"/>Árbol de Habilidades</MenubarItem>
                    </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                    <MenubarTrigger className="p-2"><Gamepad2/></MenubarTrigger>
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
