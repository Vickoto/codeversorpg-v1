
'use client';

import { useState, useRef } from 'react';
import { useAuth } from './auth-provider';
import { getSignedUploadUrl } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from './ui/input';
import { Loader2, Upload, Send } from 'lucide-react';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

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
        // No necesitamos límite aquí ya que la subida es directa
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
        
        try {
            // 1. Obtener la URL firmada desde el servidor
            const signedUrlResult = await getSignedUploadUrl({
                fileType: selectedFile.type,
                userId: user.uid,
                fileName: fileName
            });

            if (!signedUrlResult.success || !signedUrlResult.data) {
                throw new Error(signedUrlResult.error || 'No se pudo obtener la URL de subida.');
            }
            
            const { uploadUrl, publicUrl } = signedUrlResult.data;

            // 2. Subir el archivo directamente a R2 desde el cliente
            const uploadResponse = await fetch(uploadUrl, {
                method: 'PUT',
                body: selectedFile,
                headers: {
                    'Content-Type': selectedFile.type,
                },
            });

            if (!uploadResponse.ok) {
                throw new Error('La subida del archivo a R2 falló.');
            }

            // 3. La subida fue exitosa, actualizar la UI
            onImageReady(publicUrl);
            toast({ title: '¡Imagen subida!', description: 'Tu imagen ha sido guardada.' });

        } catch (error) {
            console.error('Upload failed:', error);
            const errorMessage = error instanceof Error ? error.message : 'Un error desconocido ocurrió.';
            toast({ variant: 'destructive', title: 'Error de subida', description: errorMessage });
        } finally {
            setIsUploading(false);
            setSelectedFile(null); 
            setPreviewUrl(null);
        }
    };

    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>{title}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
                <Alert>
                  <AlertTitle>Modo de Subida Directa</AlertTitle>
                  <AlertDescription>
                    Selecciona una imagen de tu dispositivo. La subida se realizará directamente al almacenamiento para máxima velocidad.
                  </AlertDescription>
                </Alert>

                {previewUrl && (
                    <div className="relative w-full aspect-video rounded-md overflow-hidden border">
                        <Image src={previewUrl} alt="Vista previa" fill objectFit="contain" />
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
