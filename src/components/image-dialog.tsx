
'use client';

import { useState, useRef } from 'react';
import { useAuth } from './auth-provider';
import { uploadFile } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from './ui/input';
import { Loader2, Upload, Send } from 'lucide-react';
import Image from 'next/image';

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
    const [isUploading, setIsUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { user } = useAuth();

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        if (file.size > 8 * 1024 * 1024) { // 8MB limit
            toast({
                variant: 'destructive',
                title: 'Archivo demasiado grande',
                description: 'Por favor, selecciona una imagen de menos de 8MB.',
            });
            return;
        }
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
      }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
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
            setPreviewUrl(null);
        };
        reader.onerror = () => {
            setIsUploading(false);
            toast({ variant: 'destructive', title: 'Error', description: 'No se pudo leer el archivo.' });
        }
        reader.readAsDataURL(selectedFile);
    };

    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>{title}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                    Selecciona una imagen de tu dispositivo para usarla como tu nuevo {fileName === 'avatar.png' ? 'avatar' : 'banner'}.
                </p>

                {previewUrl && (
                    <div className="relative w-full aspect-video rounded-md overflow-hidden border">
                        <Image src={previewUrl} alt="Vista previa" layout="fill" objectFit="contain" />
                    </div>
                )}
                
                <Input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    className="hidden"
                    accept="image/png, image/jpeg, image/gif, image/webp"
                    disabled={isUploading}
                />

                {!selectedFile && (
                    <Button onClick={handleUploadClick} variant="outline" className="w-full" disabled={isUploading}>
                        <Upload className="mr-2" />
                        Seleccionar Archivo
                    </Button>
                )}
              
                {selectedFile && (
                    <Button onClick={handleUploadConfirm} className="w-full" disabled={isUploading}>
                        {isUploading ? (
                            <Loader2 className="mr-2 animate-spin" />
                        ) : (
                            <Send className="mr-2" />
                        )}
                        Confirmar Subida de "{selectedFile.name}"
                    </Button>
                )}
            </div>
            
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="ghost" disabled={isUploading}>Cerrar</Button>
                </DialogClose>
            </DialogFooter>
        </DialogContent>
    )
}
