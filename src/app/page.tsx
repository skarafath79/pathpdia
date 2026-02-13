
import { roadmaps } from '@/lib/data';
import RoadmapCard from '@/components/RoadmapCard';

export default function Home() {
  const roleRoadmaps = roadmaps.filter(r => r.type === 'role');
  const skillRoadmaps = roadmaps.filter(r => r.type === 'skill');

  return (
    <div className="container py-12 md:py-20 flex flex-col gap-16">
      <section className="text-center flex flex-col items-center gap-6 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          <span className="bg-gradient-text">Developer Roadmaps</span>
        </h1>
        <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
          <span className="text-primary font-medium">roadmaps.sh</span> is a community effort to create roadmaps, guides and other educational content to help guide developers in picking up a path and guide their learnings.
        </p>

        <div className="flex flex-col md:flex-row gap-4 mt-4 w-full md:w-auto">
          <button className="bg-primary hover:opacity-90 text-primary-foreground font-semibold py-3 px-8 rounded-md transition-all">
            Subscribe for Updates
          </button>
          <button className="bg-card border border-muted/20 hover:border-muted text-foreground font-semibold py-3 px-8 rounded-md transition-all">
            Browse Roadmaps
          </button>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold bg-gradient-text inline-block">Role based Roadmaps</h2>
          <div className="h-px bg-card flex-grow ml-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roleRoadmaps.map((r) => (
            <RoadmapCard
              key={r.id}
              id={r.id}
              title={r.title}
              color={r.color}
              isNew={r.isNew}
            />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold bg-gradient-text inline-block">Skill based Roadmaps</h2>
          <div className="h-px bg-card flex-grow ml-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skillRoadmaps.map((r) => (
            <RoadmapCard
              key={r.id}
              id={r.id}
              title={r.title}
              color={r.color}
              isNew={r.isNew}
            />
          ))}
        </div>
      </section>

      <section className="bg-card rounded-xl p-8 md:p-12 text-center border border-muted/10">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Videos</h2>
        <p className="text-muted mb-8 max-w-2xl mx-auto">
          Learn by watching videos. We have a dedicated YouTube channel where we post videos on various topics strictly following the roadmaps.
        </p>
        <a
          href="https://youtube.com/roadmapsh"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-8 rounded-md transition-colors"
          style={{ backgroundColor: '#ef4444' }}
        >
          Visit YouTube Channel
        </a>
      </section>
    </div>
  );
}
