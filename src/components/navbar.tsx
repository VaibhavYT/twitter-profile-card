import Link from 'next/link';
import { Camera } from 'lucide-react';

export function Navbar() {
    return (
        <nav className="w-full border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-primary text-primary-foreground p-1.5 rounded-md group-hover:rotate-[-5deg] transition-transform">
                        <Camera size={20} />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-foreground">RetroPhoto</span>
                </Link>
                <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="#how-it-works" className="hover:text-primary transition-colors">How it works</Link>
                    <Link href="https://github.com" target="_blank" className="hover:text-primary transition-colors">GitHub</Link>
                </div>
            </div>
        </nav>
    );
}
