
'use client';

import { useState, useRef } from 'react';
import { useAuth } from './auth-provider';
import { generateImageAction, uploadFile } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Loader2, Sparkles, Upload, FileCheck2, Send } from 'lucide-react';

type ImageGenerationDialogProps = {
    title: string;
    onImageReady: (url: string) => void;
    fileName: 'avatar.png' | 'banner.png';
};

export const ImageGenerationDialog = ({
    title,
    onImageReady,
    fileName
} : ImageGenerationDialogProps) => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { user } = useAuth();

    const handleGenerate = async () => {
        if (!prompt || !user) return;
        setIsGenerating(true);
        setIsUploading(true); // Block all buttons
        const result = await generateImageAction({ prompt });
        if (result.success && result.data) {
            
            const uploadResult = await uploadFile({ file: result.data.imageUrl, fileType: 'image/png', userId: user.uid, fileName });
            if (uploadResult.success && uploadResult.data) {
                onImageReady(uploadResult.data.url);
                toast({ title: '¡Imagen generada y guardada!', description: 'Tu nueva imagen ha sido creada.' });
            } else {
                 toast({ variant: 'destructive', title: 'Error de subida', description: uploadResult.error });
            }
        } else {
            toast({ variant: 'destructive', title: 'Error de generación', description: result.error });
        }
        setIsGenerating(false);
        setIsUploading(false);
    }
    
    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        setSelectedFile(file);
      }
    };

    const handleUploadClick = () => {
        if (selectedFile) {
            handleUploadConfirm();
        } else {
            fileInputRef.current?.click();
        }
    };
    
    const handleUploadConfirm = async () => {
        if (!selectedFile || !user) return;

        setIsUploading(true);
        const reader = new FileReader();
        reader.onload = async (loadEvent) => {
            const base64 = loadEvent.target?.result as string;
            if (base64) {
                const uploadResult = await uploadFile({ file: base64, fileType: selectedFile.type, userId: user.uid, fileName });
                if (uploadResult.success && uploadResult.data) {
                    onImageReady(uploadResult.data.url);
                    toast({ title: '¡Imagen subida!', description: 'Tu imagen ha sido guardada.' });
                } else {
                    toast({ variant: 'destructive', title: 'Error de subida', description: uploadResult.error });
                }
            }
            setIsUploading(false);
            setSelectedFile(null); 
        };
        reader.readAsDataURL(selectedFile);
    };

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
                    disabled={isGenerating || isUploading}
                />
                 <Button onClick={handleGenerate} disabled={isGenerating || isUploading || !user} className="w-full">
                    {isGenerating ? <Loader2 className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                    Generar con IA
                </Button>
            </div>
            
            <div className="flex items-center gap-4">
              <Separator className="flex-1" />
              <span className="text-xs text-muted-foreground">O</span>
              <Separator className="flex-1" />
            </div>

            <div>
              <Input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                className="hidden"
                accept="image/*"
                disabled={isUploading}
              />
              <Button onClick={handleUploadClick} variant={selectedFile ? "default" : "outline"} className="w-full" disabled={isUploading || isGenerating}>
                 {isUploading ? (
                    <Loader2 className="mr-2 animate-spin" />
                 ) : selectedFile ? (
                    <><Send className="mr-2" />Confirmar Subida ({selectedFile.name})</>
                 ) : (
                    <><Upload className="mr-2" />Subir un Archivo</>
                 )}
              </Button>
            </div>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="ghost">Cerrar</Button>
                </DialogClose>
            </DialogFooter>
        </DialogContent>
    )
}
