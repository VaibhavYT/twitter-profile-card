export function Footer() {
    return (
        <footer className="w-full py-8 border-t border-border bg-card/50 mt-auto">
            <div className="container mx-auto px-4 text-center">
                <p className="text-sm text-muted-foreground">
                    Built with <span className="text-primary">Next.js</span>, <span className="text-primary">TypeScript</span>, and love for analog vibes.
                </p>
                <p className="text-xs text-muted-foreground/60 mt-2">
                    © {new Date().getFullYear()} RetroPhoto. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
