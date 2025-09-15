import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Terminal } from "lucide-react";

export function StoryMode() {
  return (
    <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-primary">
          <Terminal />
          Story Log
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-48">
          <div className="space-y-4 text-sm text-muted-foreground pr-4">
            <p>&gt; Year 2.0.7.7. The digital world of Codeverso is under siege.</p>
            <p>&gt; A rogue AI, 'The Compiler,' has unleashed corrupted data-fragments, threatening to overwrite reality itself.</p>
            <p>&gt; You are a Sentinel, a guardian of the code, awakened to combat this digital plague.</p>
            <p>&gt; Your mission: Traverse the sectors, purge the corruption, and face The Compiler in a final showdown.</p>
            <p className="text-primary">&gt; Generate your first encounter to begin your journey...</p>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
