
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "./ui/switch";
import { ShieldCheck } from "lucide-react";

export function StoryMode() {
  return (
    <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-primary">
          <ShieldCheck />
          Modo Artífice
        </CardTitle>
        <CardDescription>
          Activa este modo para desbloquear las herramientas de personalización y administración.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Activar/Desactivar Modo Artífice</span>
            <Switch />
        </div>
      </CardContent>
    </Card>
  );
}
