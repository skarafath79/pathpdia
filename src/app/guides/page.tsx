
import Link from 'next/link';

const guides = [
    { id: 'http-3', title: 'HTTP/3 Explained', category: 'General', description: 'Everything you need to know about HTTP/3' },
    { id: 'git-beginners', title: 'Git for Beginners', category: 'Version Control', description: 'Master the basics of Git version control' },
    { id: 'react-hooks', title: 'React Hooks Deep Dive', category: 'Frontend', description: 'Advanced patterns with React Hooks' },
    { id: 'flexbox-grid', title: 'Flexbox vs Grid', category: 'CSS', description: 'When to use what and how they differ' },
    { id: 'jwt-auth', title: 'JWT Authentication', category: 'Security', description: 'Implementing secure authentication with JSON Web Tokens' },
    { id: 'node-architecture', title: 'Node.js Architecture', category: 'Backend', description: 'Understanding the event loop and non-blocking I/O' },
];

export default function GuidesPage() {
    return (
        <div className="container py-12 md:py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-text inline-block">Guides</h1>
                <p className="text-xl text-muted max-w-2xl mx-auto">
                    In-depth guides and articles to help you master various topics in software development.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {guides.map((guide) => (
                    <Link href={`/guides/${guide.id}`} key={guide.id} className="block group">
                        <div className="border border-card bg-card p-6 rounded-lg hover:border-primary transition-colors h-full hover:shadow-lg flex flex-col justify-between">
                            <div>
                                <span className="text-xs text-secondary font-bold uppercase tracking-wider mb-3 block">{guide.category}</span>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{guide.title}</h3>
                                <p className="text-muted text-sm line-clamp-3">{guide.description}</p>
                            </div>
                            <div className="mt-4 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                Read Guide &rarr;
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}
