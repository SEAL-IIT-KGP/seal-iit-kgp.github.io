import { PROJECTS } from '../../lib/seedData';
import { fetchSheet } from '../../lib/sheets';

export const metadata = { title: 'Projects – SEAL IIT Kharagpur' };
export const revalidate = 30;

async function getProjects() {
  const data = await fetchSheet('Projects');
  return data?.length ? data : PROJECTS;
}

export default async function ProjectsPage() {
  const projects = await getProjects();
  const ongoing = projects.filter(p => (p.status || p.Status || '').toLowerCase() !== 'completed');
  const completed = projects.filter(p => (p.status || p.Status || '').toLowerCase() === 'completed');

  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="tag mb-4">Research</div>
        <h1 className="text-5xl sm:text-7xl font-black text-white leading-none mb-4">Projects</h1>
        <p className="text-gray-400 max-w-xl text-lg">
          Funded and collaborative research projects in hardware security and cryptography.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">

        {/* Ongoing */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-xs text-electric/60 uppercase tracking-widest">Ongoing</span>
            <div className="flex-1 glow-line" />
            <span className="flex items-center gap-1.5 font-mono text-xs text-electric/60">
              <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
              {ongoing.length} active
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ongoing.map((p, i) => {
              const title = p.title || p.Title;
              const desc = p.description || p.Description;
              const agency = p.fundingAgency || p.FundingAgency;
              const duration = p.duration || p.Duration;
              return (
                <div key={i} className="glass rounded-2xl p-7 group hover:bg-white/[0.04] transition-all relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
                    style={{ background: 'linear-gradient(180deg, #00c8ff, transparent)' }} />
                  <div className="pl-4">
                    <h3 className="text-white font-bold text-base leading-snug mb-2">{title}</h3>
                    {desc && <p className="text-gray-400 text-sm leading-relaxed mb-4">{desc}</p>}
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                      {agency && (
                        <span className="text-electric/80">{agency}</span>
                      )}
                      {duration && (
                        <span className="text-gray-600">{duration}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Completed */}
        {completed.length > 0 && (
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="font-mono text-xs text-gray-600 uppercase tracking-widest">Completed</span>
              <div className="flex-1 h-px bg-white/5" />
              <span className="font-mono text-xs text-gray-600">{completed.length}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completed.map((p, i) => {
                const title = p.title || p.Title;
                const desc = p.description || p.Description;
                const agency = p.fundingAgency || p.FundingAgency;
                const duration = p.duration || p.Duration;
                return (
                  <div key={i} className="glass rounded-2xl p-7 opacity-60 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl bg-emerald-500/50" />
                    <div className="pl-4">
                      <h3 className="text-white font-semibold text-base leading-snug mb-2">{title}</h3>
                      {desc && <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>}
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                        {agency && <span className="text-emerald-400/70">{agency}</span>}
                        {duration && <span className="text-gray-600">{duration}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
