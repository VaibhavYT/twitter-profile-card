'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, RefreshCw, Wand2, LayoutTemplate } from 'lucide-react';
import { useEffect } from 'react';
import { ColorPicker } from './color-picker';
import { TextControls, TextStyle } from './text-controls';

const settingsSchema = z.object({
    intensity: z.number().min(0).max(100),
    grain: z.number().min(0).max(100),
    vignette: z.number().min(0).max(100),
    tone: z.enum(['warm', 'cool', 'neutral']),
});

export type EditorSettings = z.infer<typeof settingsSchema>;

interface EditorPanelProps {
    onSettingsChange: (settings: EditorSettings) => void;
    isProcessing: boolean;
    onDownload: () => void;
    canDownload: boolean;

    // Card Props
    cardTitle: string;
    onCardTitleChange: (val: string) => void;
    cardDate: string;
    onCardDateChange: (val: string) => void;
    cardBackground: string;
    onCardBackgroundChange: (val: string) => void;
    textStyle: TextStyle;
    onTextStyleChange: (val: TextStyle) => void;
}

export function EditorPanel({
    onSettingsChange,
    isProcessing,
    onDownload,
    canDownload,
    cardTitle,
    onCardTitleChange,
    cardDate,
    onCardDateChange,
    cardBackground,
    onCardBackgroundChange,
    textStyle,
    onTextStyleChange
}: EditorPanelProps) {
    const form = useForm<EditorSettings>({
        resolver: zodResolver(settingsSchema),
        defaultValues: {
            intensity: 50,
            grain: 20,
            vignette: 30,
            tone: 'warm',
        },
        mode: 'onChange',
    });

    const { watch, setValue } = form;
    const values = watch();

    // Debounce settings change to avoid too many API calls
    // Track individual values to avoid re-triggering on object reference changes
    useEffect(() => {
        const timer = setTimeout(() => {
            onSettingsChange(values);
        }, 500); // 500ms debounce

        return () => clearTimeout(timer);
    }, [values.intensity, values.grain, values.vignette, values.tone, onSettingsChange]);

    return (
        <Card className="w-full h-full border-border/50 bg-card/50 backdrop-blur-sm flex flex-col">
            <CardHeader className="pb-2">
                <CardTitle className="text-xl font-serif tracking-wide">Editor</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto">
                <Tabs defaultValue="filter" className="w-full">
                    <TabsList className="w-full grid grid-cols-2 mb-6">
                        <TabsTrigger value="filter" className="flex items-center gap-2">
                            <Wand2 className="w-4 h-4" /> Filter
                        </TabsTrigger>
                        <TabsTrigger value="card" className="flex items-center gap-2">
                            <LayoutTemplate className="w-4 h-4" /> Card
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="filter" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {/* Tone Selection */}
                        <div className="space-y-3">
                            <Label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Tone</Label>
                            <Tabs
                                defaultValue="warm"
                                value={values.tone}
                                onValueChange={(val) => setValue('tone', val as 'warm' | 'cool' | 'neutral')}
                                className="w-full"
                            >
                                <TabsList className="w-full grid grid-cols-3 bg-muted/50">
                                    <TabsTrigger value="warm">Warm</TabsTrigger>
                                    <TabsTrigger value="neutral">Neutral</TabsTrigger>
                                    <TabsTrigger value="cool">Cool</TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>

                        {/* Intensity Slider */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <Label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Intensity</Label>
                                <span className="text-xs font-mono text-muted-foreground">{values.intensity}%</span>
                            </div>
                            <Slider
                                value={[values.intensity]}
                                min={0}
                                max={100}
                                step={1}
                                onValueChange={(vals) => setValue('intensity', vals[0])}
                                className="py-2"
                            />
                        </div>

                        {/* Grain Slider */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <Label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Film Grain</Label>
                                <span className="text-xs font-mono text-muted-foreground">{values.grain}%</span>
                            </div>
                            <Slider
                                value={[values.grain]}
                                min={0}
                                max={100}
                                step={1}
                                onValueChange={(vals) => setValue('grain', vals[0])}
                                className="py-2"
                            />
                        </div>

                        {/* Vignette Slider */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <Label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Vignette</Label>
                                <span className="text-xs font-mono text-muted-foreground">{values.vignette}%</span>
                            </div>
                            <Slider
                                value={[values.vignette]}
                                min={0}
                                max={100}
                                step={1}
                                onValueChange={(vals) => setValue('vignette', vals[0])}
                                className="py-2"
                            />
                        </div>
                    </TabsContent>

                    <TabsContent value="card" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <TextControls
                            title={cardTitle}
                            onTitleChange={onCardTitleChange}
                            date={cardDate}
                            onDateChange={onCardDateChange}
                            textStyle={textStyle}
                            onTextStyleChange={onTextStyleChange}
                        />

                        <div className="space-y-3">
                            <Label>Background Color</Label>
                            <ColorPicker
                                selectedColor={cardBackground}
                                onColorSelect={onCardBackgroundChange}
                            />
                        </div>
                    </TabsContent>
                </Tabs>

                <div className="pt-6 border-t border-border/50 mt-6">
                    <Button
                        className="w-full text-lg font-medium"
                        size="lg"
                        onClick={onDownload}
                        disabled={!canDownload || isProcessing}
                    >
                        {isProcessing ? (
                            <>
                                <RefreshCw className="mr-2 h-5 w-5 animate-spin" /> Processing...
                            </>
                        ) : (
                            <>
                                <Download className="mr-2 h-5 w-5" /> Download Card
                            </>
                        )}
                    </Button>
                </div>

            </CardContent>
        </Card>
    );
}
