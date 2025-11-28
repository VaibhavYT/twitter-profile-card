'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

export function HeroSection() {
    const scrollToEditor = () => {
        const editor = document.getElementById('editor');
        if (editor) {
            editor.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative w-full py-20 md:py-32 flex flex-col items-center justify-center text-center overflow-hidden">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}>
            </div>

            <div className="container px-4 z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 tracking-wide uppercase">
                        Analog Vibes for the Digital Age
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 max-w-4xl mx-auto leading-tight">
                        Transform your photos into <span className="text-primary italic">timeless memories</span>.
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                        Apply authentic vintage film effects, grain, and color grading to your digital photos in seconds. No account required.
                    </p>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button size="lg" onClick={scrollToEditor} className="text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20">
                            Start Editing <ArrowDown className="ml-2 h-5 w-5" />
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
