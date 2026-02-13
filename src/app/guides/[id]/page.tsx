
import Link from 'next/link';

export default function GuideDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="container py-12 md:py-20 max-w-3xl mx-auto">
            <Link href="/guides" className="text-muted hover:text-foreground text-sm font-medium mb-6 inline-block no-underline">&larr; Back to Guides</Link>

            <article className="mt-8">
                <h1 className="text-4xl md:text-5xl font-black mb-8 capitalize leading-tight">{params.id.replace(/-/g, ' ')}</h1>

                <div className="flex items-center gap-4 mb-12 text-sm text-muted">
                    <span>Updated March 2025</span>
                    <span>&bull;</span>
                    <span>5 min read</span>
                </div>

                <p className="text-xl text-muted mb-8 leading-relaxed">
                    This is a comprehensive guide about {params.id.replace(/-/g, ' ')}. It covers the fundamental concepts and advanced techniques you need to know.
                </p>

                <h2 className="text-2xl font-bold mt-12 mb-4 text-foreground">Introduction</h2>
                <p className="text-muted mb-6 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>

                <div className="bg-card border border-muted/20 rounded-lg p-6 my-8 font-mono text-sm text-muted overflow-x-auto">
                    <code className="block">
                        <span className="text-secondary">const</span> <span className="text-primary">greeting</span> = <span className="text-green-400">"Hello World"</span>;<br />
                        <span className="text-secondary">console</span>.<span className="text-blue-400">log</span>(greeting);
                    </code>
                </div>

                <h2 className="text-2xl font-bold mt-12 mb-4 text-foreground">Key Concepts</h2>
                <p className="text-muted mb-6 leading-relaxed">
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>

                <ul className="list-disc pl-6 mb-8 text-muted space-y-2 marker:text-primary">
                    <li>First important concept to understand</li>
                    <li>Second key takeaway from this guide</li>
                    <li>Third point that simplifies everything</li>
                </ul>

                <h2 className="text-2xl font-bold mt-12 mb-4 text-foreground">Conclusion</h2>
                <p className="text-muted mb-6 leading-relaxed">
                    In conclusion, mastering {params.id.replace(/-/g, ' ')} requires practice and patience. Keep building and experimenting.
                </p>
            </article>

            <div className="mt-20 pt-10 border-t border-muted/20">
                <h3 className="text-xl font-bold mb-6">Related Guides</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link href="/guides/git-beginners" className="block border border-card bg-card p-4 rounded-lg hover:border-primary transition-colors">
                        <h4 className="font-bold mb-1">Git for Beginners</h4>
                        <p className="text-sm text-muted">Master version control</p>
                    </Link>
                    <Link href="/guides/react-hooks" className="block border border-card bg-card p-4 rounded-lg hover:border-primary transition-colors">
                        <h4 className="font-bold mb-1">React Hooks</h4>
                        <p className="text-sm text-muted">Deep dive into hooks</p>
                    </Link>
                </div>
            </div>
        </div>
    );
}
