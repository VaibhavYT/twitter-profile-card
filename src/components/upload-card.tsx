'use client';

import { useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileImage } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface UploadCardProps {
    onFileSelect: (file: File) => void;
}

export function UploadCard({ onFileSelect }: UploadCardProps) {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            validateAndSelect(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            validateAndSelect(e.target.files[0]);
        }
    };

    const validateAndSelect = (file: File) => {
        // Check type
        if (!file.type.startsWith('image/')) {
            toast.error('Please upload an image file (JPEG, PNG, WebP).');
            return;
        }

        // Check size (e.g., 5MB)
        if (file.size > 5 * 1024 * 1024) {
            toast.error('File size too large. Max 5MB.');
            return;
        }

        onFileSelect(file);
        toast.success('Image uploaded successfully!');
    };

    return (
        <Card className={cn(
            "w-full max-w-md mx-auto border-2 border-dashed transition-all duration-300 cursor-pointer bg-card/50 hover:bg-card",
            isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-muted-foreground/25"
        )}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center space-y-4">
                <div className={cn(
                    "p-4 rounded-full transition-colors duration-300",
                    isDragging ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                )}>
                    <Upload size={32} />
                </div>

                <div className="space-y-2">
                    <h3 className="font-semibold text-lg text-foreground">Upload your photo</h3>
                    <p className="text-sm text-muted-foreground">
                        Drag and drop or click to browse
                    </p>
                    <p className="text-xs text-muted-foreground/60">
                        Supports JPG, PNG, WebP up to 5MB
                    </p>
                </div>

                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                />
            </CardContent>
        </Card>
    );
}
