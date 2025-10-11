/**
 * @fileOverview El Sello de la Criatura Montada.
 * Resuelve el bug de superposición visual de los sprites.
 */
'use client';
import Image from 'next/image';

export const MountedCreature = ({ spriteUrl }: { spriteUrl: string }) => {
  return (
    <div
      className="absolute inset-0 z-10 pointer-events-none"
      style={{
        transform: 'translateY(-40%) scale(0.8)', // Ajusta esto para la posición correcta
      }}
    >
      <Image
        src={spriteUrl}
        alt="Criatura Montada"
        width={80}
        height={80}
        className="object-contain"
      />
    </div>
  );
};
