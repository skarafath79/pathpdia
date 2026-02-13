
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-card bg-background py-12">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
                    <div className="flex flex-col gap-4">
                        <span className="font-bold text-lg text-foreground">roadmaps.sh</span>
                        <p className="text-muted max-w-xs">
                            Community created roadmaps, articles, resources and journeys to help you choose your path and grow in your career.
                        </p>
                        <div className="flex gap-4 text-muted">
                            <span className="hover:text-foreground cursor-pointer">Twitter</span>
                            <span className="hover:text-foreground cursor-pointer">GitHub</span>
                            <span className="hover:text-foreground cursor-pointer">LinkedIn</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 md:col-span-2">
                        <div className="flex flex-col gap-3">
                            <h4 className="font-medium text-foreground">Resources</h4>
                            <Link href="/roadmaps" className="text-muted hover:text-foreground">Roadmaps</Link>
                            <Link href="/guides" className="text-muted hover:text-foreground">Guides</Link>
                            <Link href="/videos" className="text-muted hover:text-foreground">Videos</Link>
                            <Link href="/about" className="text-muted hover:text-foreground">About</Link>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h4 className="font-medium text-foreground">Legal</h4>
                            <Link href="/terms" className="text-muted hover:text-foreground">Terms</Link>
                            <Link href="/privacy" className="text-muted hover:text-foreground">Privacy</Link>
                            <Link href="/contact" className="text-muted hover:text-foreground">Contact</Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-card mt-12 pt-8 text-center text-muted text-xs">
                    &copy; {new Date().getFullYear()} roadmaps.sh clone. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
