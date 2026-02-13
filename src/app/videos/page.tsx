
import Link from 'next/link';

const videos = [
    { id: '1', title: 'Frontend Developer Roadmap', duration: '12:34', thumbnail: 'https://img.youtube.com/vi/u72H_zZzksw/maxresdefault.jpg' },
    { id: '2', title: 'Backend Developer Roadmap', duration: '15:20', thumbnail: 'https://img.youtube.com/vi/tN6oJu2DqCM/maxresdefault.jpg' },
    { id: '3', title: 'DevOps Roadmap', duration: '10:15', thumbnail: 'https://img.youtube.com/vi/9QZJpLzWqg0/maxresdefault.jpg' },
];

export default function VideosPage() {
    return (
        <div className="container py-12 md:py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-text inline-block">Videos</h1>
                <p className="text-xl text-muted max-w-2xl mx-auto">
                    Learn by watching videos. We have a dedicated YouTube channel where we post videos on various topics strictly following the roadmaps.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {videos.map((video) => (
                    <a
                        href={`https://www.youtube.com/watch?v=${video.id}`} // Dummy link logic
                        target="_blank"
                        rel="noopener noreferrer"
                        key={video.id}
                        className="block group"
                    >
                        <div className="bg-card rounded-lg overflow-hidden border border-card group-hover:border-primary transition-all shadow-lg group-hover:shadow-primary/20">
                            <div className="relative aspect-video bg-muted/20">
                                {/* Fallback styling if image fails (using color block) */}
                                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 border-b border-muted/20">
                                    <span className="text-muted text-sm">Video Thumbnail</span>
                                </div>
                                {/* Duration Badge */}
                                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                                    {video.duration}
                                </div>
                                {/* Play Icon */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                                    <svg className="w-12 h-12 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">{video.title}</h3>
                                <span className="text-sm text-muted">Watch on YouTube &rarr;</span>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    )
}
