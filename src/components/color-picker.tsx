'use client';

import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export const COLORS = [
    { name: 'Yellow', value: '#FFD700' },
    { name: 'Sky Blue', value: '#87CEEB' },
    { name: 'Hot Pink', value: '#FF69B4' },
    { name: 'Green', value: '#00FF7F' },
    { name: 'Red', value: '#FF6347' },
    { name: 'Purple', value: '#8A2BE2' },
    { name: 'Gray', value: '#808080' },
    { name: 'Lavender', value: '#E6E6FA' },
    { name: 'Orange', value: '#FFA500' },
    { name: 'Rainbow', value: 'linear-gradient(to right, #ff0000, #ffa500, #ffff00, #008000, #0000ff, #4b0082, #ee82ee)' },
    { name: 'Sunset', value: 'linear-gradient(to right, #ff7e5f, #feb47b)' },
    { name: 'Ocean', value: 'linear-gradient(to right, #2b5876, #4e4376)' },
];

interface ColorPickerProps {
    selectedColor: string;
    onColorSelect: (color: string) => void;
}

export function ColorPicker({ selectedColor, onColorSelect }: ColorPickerProps) {
    return (
        <div className="grid grid-cols-5 gap-3 p-2 bg-muted/20 rounded-lg">
            {COLORS.map((color) => (
                <button
                    key={color.name}
                    className={cn(
                        "w-8 h-8 rounded-full shadow-sm hover:scale-110 transition-transform relative border border-border/20",
                        selectedColor === color.value && "ring-2 ring-primary ring-offset-2"
                    )}
                    style={{ background: color.value }}
                    onClick={() => onColorSelect(color.value)}
                    title={color.name}
                >
                    {selectedColor === color.value && (
                        <Check className="w-4 h-4 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-md" />
                    )}
                </button>
            ))}
        </div>
    );
}
