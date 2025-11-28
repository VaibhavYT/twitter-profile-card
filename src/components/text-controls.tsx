'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Bold, Italic, Underline, Strikethrough } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TextStyle {
    bold: boolean;
    italic: boolean;
    underline: boolean;
    strikethrough: boolean;
}

interface TextControlsProps {
    title: string;
    onTitleChange: (value: string) => void;
    date: string;
    onDateChange: (value: string) => void;
    textStyle: TextStyle;
    onTextStyleChange: (style: TextStyle) => void;
}

export function TextControls({
    title,
    onTitleChange,
    date,
    onDateChange,
    textStyle,
    onTextStyleChange
}: TextControlsProps) {

    const toggleStyle = (key: keyof TextStyle) => {
        onTextStyleChange({
            ...textStyle,
            [key]: !textStyle[key]
        });
    };

    return (
        <div className="space-y-6">
            {/* Title Input */}
            <div className="space-y-2">
                <Label htmlFor="card-title">Title</Label>
                <Input
                    id="card-title"
                    value={title}
                    onChange={(e) => onTitleChange(e.target.value)}
                    placeholder="What's on your mind?"
                    maxLength={50}
                />
            </div>

            {/* Text Style Toggles */}
            <div className="space-y-2">
                <Label>Text Style</Label>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => toggleStyle('bold')}
                        className={cn(textStyle.bold && "bg-primary/10 text-primary border-primary")}
                        title="Bold"
                    >
                        <Bold className="w-4 h-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => toggleStyle('italic')}
                        className={cn(textStyle.italic && "bg-primary/10 text-primary border-primary")}
                        title="Italic"
                    >
                        <Italic className="w-4 h-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => toggleStyle('underline')}
                        className={cn(textStyle.underline && "bg-primary/10 text-primary border-primary")}
                        title="Underline"
                    >
                        <Underline className="w-4 h-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => toggleStyle('strikethrough')}
                        className={cn(textStyle.strikethrough && "bg-primary/10 text-primary border-primary")}
                        title="Strikethrough"
                    >
                        <Strikethrough className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            {/* Date Input */}
            <div className="space-y-2">
                <Label htmlFor="card-date">Date</Label>
                <Input
                    id="card-date"
                    type="date"
                    value={date}
                    onChange={(e) => onDateChange(e.target.value)}
                />
            </div>
        </div>
    );
}
