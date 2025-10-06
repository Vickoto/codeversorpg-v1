"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function SimEntryProbe() {
  const router = useRouter();

  const handleEnterSim = () => {
    router.push("/training");
  };

  const handleTest = () => {
    router.push("/test");
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <Button onClick={handleEnterSim} className="bg-blue-600 hover:bg-blue-700">
        Entrar a la Simulación
      </Button>

      <Button onClick={handleTest} className="bg-green-600 hover:bg-green-700">
        🚧 Ir a Prueba (Test)
      </Button>
    </div>
  );
}
