
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="border-b border-card bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent" style={{ background: 'linear-gradient(to right, #bf94e4, #66b3ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            roadmaps.sh
          </span>
        </Link>
        <div className="hidden md:flex gap-6 text-sm font-medium text-muted">
          <Link href="/roadmaps" className="hover:text-foreground transition-colors">Roadmaps</Link>
          <Link href="/best-practices" className="hover:text-foreground transition-colors">Best Practices</Link>
          <Link href="/guides" className="hover:text-foreground transition-colors">Guides</Link>
          <Link href="/videos" className="hover:text-foreground transition-colors">Videos</Link>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 text-sm text-muted hover:text-foreground bg-card px-3 py-1.5 rounded-md border border-card transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            Search
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 ml-2">CTRL K</kbd>
          </button>
          <Link href="/login" className="text-sm font-medium hover:text-foreground transition-colors">Login</Link>
          <Link href="/signup" className="hidden md:flex bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-md hover:opacity-90 transition-opacity" style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}>Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}
