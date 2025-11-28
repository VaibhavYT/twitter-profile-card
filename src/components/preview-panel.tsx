'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { TextStyle } from './text-controls';

interface PreviewPanelProps {
    originalUrl: string | null;
    processedUrl: string | null;
    isProcessing: boolean;

    // Card Props
    cardTitle: string;
    cardDate: string;
    cardBackground: string;
    textStyle: TextStyle;
    previewRef: React.RefObject<HTMLDivElement | null>;
}

export function PreviewPanel({
    originalUrl,
    processedUrl,
    isProcessing,
    cardTitle,
    cardDate,
    cardBackground,
    textStyle,
    previewRef
}: PreviewPanelProps) {
    const [showOriginal, setShowOriginal] = useState(false);

    if (!originalUrl) {
        return (
            <Card className="w-full h-full min-h-[400px] flex items-center justify-center bg-muted/30 border-dashed border-2 border-muted-foreground/20">
                <div className="text-center text-muted-foreground">
                    <ImageIcon className="mx-auto h-12 w-12 mb-4 opacity-50" />
                    <p className="text-lg font-medium">No image selected</p>
                    <p className="text-sm opacity-70">Upload a photo to start editing</p>
                </div>
            </Card>
        );
    }

    const currentUrl = showOriginal ? originalUrl : (processedUrl || originalUrl);

    return (
        <div className="relative w-full h-full flex flex-col gap-4">
            <Card className="relative w-full overflow-hidden bg-muted/10 border-border/50 shadow-inner min-h-[500px] flex items-center justify-center p-8">

                {/* Capture Area */}
                <div
                    ref={previewRef}
                    className="relative flex flex-col items-center justify-center p-8 md:p-12 shadow-2xl transition-all duration-300"
                    style={{
                        background: cardBackground,
                        minWidth: '350px',
                        maxWidth: '100%',
                        aspectRatio: '4/5', // Common social media ratio
                    }}
                >
                    {/* Image Container */}
                    <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden rounded-sm bg-black/5 shadow-inner mb-6">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={currentUrl}
                                src={currentUrl}
                                alt="Preview"
                                initial={{ opacity: 0.8 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0.8 }}
                                transition={{ duration: 0.3 }}
                                className={cn(
                                    "max-w-full max-h-[400px] object-contain shadow-md",
                                    isProcessing && "blur-sm opacity-80"
                                )}
                            />
                        </AnimatePresence>

                        {isProcessing && (
                            <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/10 backdrop-blur-[1px]">
                                <div className="bg-background/80 backdrop-blur-md text-foreground px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium">
                                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                    Developing...
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Text Content */}
                    <div className="w-full text-center space-y-2">
                        {cardTitle && (
                            <h2
                                className={cn(
                                    "text-2xl text-foreground font-serif tracking-wide break-words",
                                    textStyle.bold && "font-bold",
                                    textStyle.italic && "italic",
                                    textStyle.underline && "underline",
                                    textStyle.strikethrough && "line-through",
                                )}
                            >
                                {cardTitle}
                            </h2>
                        )}
                        {cardDate && (
                            <p className="text-sm text-foreground/70 font-mono uppercase tracking-widest">
                                {cardDate}
                            </p>
                        )}
                    </div>
                </div>

                {/* Comparison Toggle (Outside capture area) */}
                <div className="absolute bottom-4 right-4 z-20">
                    <Button
                        variant="secondary"
                        size="sm"
                        className="shadow-lg backdrop-blur-md bg-background/80 hover:bg-background/90"
                        onMouseDown={() => setShowOriginal(true)}
                        onMouseUp={() => setShowOriginal(false)}
                        onMouseLeave={() => setShowOriginal(false)}
                        onTouchStart={() => setShowOriginal(true)}
                        onTouchEnd={() => setShowOriginal(false)}
                    >
                        {showOriginal ? (
                            <>
                                <EyeOff className="mr-2 h-4 w-4" /> Original
                            </>
                        ) : (
                            <>
                                <Eye className="mr-2 h-4 w-4" /> Hold to Compare
                            </>
                        )}
                    </Button>
                </div>

            </Card>
        </div>
    );
}
