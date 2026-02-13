
import Link from 'next/link';

interface RoadmapCardProps {
    id: string;
    title: string;
    color?: string;
    isNew?: boolean;
}

export default function RoadmapCard({ id, title, color = '#ffffff', isNew }: RoadmapCardProps) {
    return (
        <Link href={`/roadmap/${id}`} className="block h-full">
            <div
                className="h-full bg-card border border-card rounded-md p-4 flex items-center justify-between hover:border-primary hover:scale-105 transition-all duration-200 group relative overflow-hidden"
            >
                <div
                    className="absolute left-0 top-0 bottom-0 w-1 transition-all group-hover:w-1.5"
                    style={{ backgroundColor: color }}
                />
                <span className="font-medium text-sm md:text-base pl-3">{title}</span>
                {isNew && (
                    <span className="bg-purple-500/20 text-purple-300 text-xs px-2 py-0.5 rounded-full border border-purple-500/30">
                        New
                    </span>
                )}
            </div>
        </Link>
    );
}
