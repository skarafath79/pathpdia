
import { roadmaps } from '@/lib/data';
import { notFound } from 'next/navigation';
import RoadmapTree from '@/components/RoadmapTree';
import Link from 'next/link';
import { Metadata } from 'next';

export async function generateStaticParams() {
    return roadmaps.map((roadmap) => ({
        slug: roadmap.id,
    }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const roadmap = roadmaps.find((r) => r.id === params.slug);
    if (!roadmap) {
        return { title: 'Not Found' };
    }
    return {
        title: `${roadmap.title} Roadmap - roadmaps.sh clone`,
        description: roadmap.description,
    };
}

export default function RoadmapPage({ params }: { params: { slug: string } }) {
    const roadmap = roadmaps.find((r) => r.id === params.slug);

    if (!roadmap) {
        notFound();
    }

    return (
        <div className="container py-12 md:py-20 animate-fade-in relative">
            <div className="mb-4">
                <Link href="/" className="text-secondary hover:underline text-sm font-medium">&larr; Back to Roadmaps</Link>
            </div>

            <div className="text-center mb-16 relative z-10">
                <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
                    style={{ backgroundColor: `${roadmap.color}20`, color: roadmap.color }}
                >
                    {roadmap.type.toUpperCase()} ROADMAP
                </span>
                <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">{roadmap.title}</h1>
                <p className="text-xl text-muted max-w-2xl mx-auto leading-relaxed">{roadmap.description}</p>

                <div className="flex justify-center gap-4 mt-8">
                    <button className="bg-foreground text-background font-bold py-2 px-6 rounded-md hover:opacity-90 transition-opacity">
                        Download PDF
                    </button>
                    <button className="bg-card border border-muted/20 text-foreground font-medium py-2 px-6 rounded-md hover:bg-muted/10 transition-colors">
                        Subscribe
                    </button>
                </div>
            </div>

            <div className="relative max-w-4xl mx-auto bg-card/30 rounded-xl p-8 border border-muted/10 min-h-[400px]">
                <RoadmapTree nodes={roadmap.nodes || []} color={roadmap.color} />
            </div>
        </div>
    );
}
