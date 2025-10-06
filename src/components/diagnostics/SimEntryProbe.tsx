"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SimEntryProbe() {
  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <Link href="/training" className="w-full flex justify-center">
        <Button className="bg-blue-600 hover:bg-blue-700 w-full">
          Entrar a la Simulación
        </Button>
      </Link>

      <Link href="/test" className="w-full flex justify-center">
        <Button className="bg-green-600 hover:bg-green-700 w-full">
          🚧 Ir a Prueba (Test)
        </Button>
      </Link>
    </div>
  );
}
