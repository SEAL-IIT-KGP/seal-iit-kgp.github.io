import { Github, Star, ExternalLink, BookOpen } from 'lucide-react';
import { TOOLS } from '../../lib/seedData';
import { fetchSheet, getField, normalizeUrl } from '../../lib/sheets';

export const metadata = { title: 'Tools & Software – SEAL IIT Kharagpur' };
export const revalidate = 30;

function truthy(value) {
  return ['true', 'yes', '1', 'y'].includes(String(value ?? '').trim().toLowerCase());
}

function normalizeTool(row) {
  return {
    name: getField(row, ['Name']),
    tagline: getField(row, ['Tagline']),
    description: getField(row, ['Description']),
    url: normalizeUrl(getField(row, ['Url', 'URL', 'Link'])),
    paper: getField(row, ['Paper']),
    paperUrl: normalizeUrl(getField(row, ['PaperUrl', 'Paper URL'])),
    language: getField(row, ['Language'], 'Code'),
    langColor: getField(row, ['LangColor', 'Lang Color'], '#8b8b8b'),
    stars: Number(getField(row, ['Stars'], 0)) || 0,
    category: getField(row, ['Category']),
    featured: truthy(getField(row, ['Featured'])),
  };
}

async function getTools() {
  const sheet = await fetchSheet('Tools');
  if (sheet?.length) return sheet.map(normalizeTool);
  return TOOLS;
}

const CATEGORY_COLORS = {
  'Microarchitecture': { bg: 'var(--cat-arch-bg)',  border: 'var(--cat-arch-bdr)',  text: 'var(--cat-arch-txt)' },
  'Cache Security':    { bg: 'var(--cat-cache-bg)', border: 'var(--cat-cache-bdr)', text: 'var(--cat-cache-txt)' },
  'Hardware Trojans':  { bg: 'var(--cat-tro-bg)',   border: 'var(--cat-tro-bdr)',   text: 'var(--cat-tro-txt)' },
  'Cryptography':      { bg: 'var(--cat-cry-bg)',   border: 'var(--cat-cry-bdr)',   text: 'var(--cat-cry-txt)' },
  'PUFs':              { bg: 'var(--cat-puf-bg)',   border: 'var(--cat-puf-bdr)',   text: 'var(--cat-puf-txt)' },
  'Post-Quantum':      { bg: 'var(--cat-pq-bg)',    border: 'var(--cat-pq-bdr)',    text: 'var(--cat-pq-txt)' },
  'Side-Channel':      { bg: 'var(--cat-sc-bg)',    border: 'var(--cat-sc-bdr)',    text: 'var(--cat-sc-txt)' },
};

function CategoryPill({ cat }) {
  const s = CATEGORY_COLORS[cat] || { bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.1)', text: 'var(--text-2)' };
  return (
    <span className="badge text-xs font-mono"
      style={{ background: s.bg, borderColor: s.border, color: s.text }}>
      {cat}
    </span>
  );
}

// IC Package visual - the tool card looks like an integrated circuit
function ToolCard({ tool, featured }) {
  return (
    <div className={`ic-card rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-1 ${featured ? 'col-span-1 md:col-span-1' : ''}`}
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>

      {/* IC top bar - like the mark on a chip package */}
      <div className="px-5 pt-4 pb-3 flex items-start justify-between gap-3"
        style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-2.5">
          {/* Chip notch - every IC has this orientation marker */}
          <div className="relative w-8 h-8 rounded flex items-center justify-center shrink-0"
            style={{ background: 'var(--electric-2)', border: '1px solid var(--electric)' }}>
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{ background: 'var(--bg)', border: '1px solid var(--electric)', opacity: 0.7 }} />
            <Github className="w-3.5 h-3.5" style={{ color: 'var(--electric)' }} />
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest mb-0.5" style={{ color: 'var(--text-3)' }}>
              SEAL-IIT-KGP
            </div>
            <h3 className="font-bold text-sm leading-none" style={{ color: 'var(--text)' }}>{tool.name}</h3>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {tool.stars > 0 && (
            <span className="flex items-center gap-1 font-mono text-xs" style={{ color: 'var(--text-3)' }}>
              <Star className="w-3 h-3" style={{ color: 'var(--amber)' }} fill="var(--amber)" />
              {tool.stars}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4">
        <p className="font-semibold text-sm mb-1.5 leading-snug" style={{ color: 'var(--text)' }}>
          {tool.tagline}
        </p>
        <p className="text-xs leading-relaxed line-clamp-3" style={{ color: 'var(--text-2)' }}>
          {tool.description}
        </p>
      </div>

      {/* Metadata strip - PCB silk-screen style */}
      <div className="px-5 pb-3 flex flex-wrap items-center gap-2">
        <CategoryPill cat={tool.category} />
        {/* Language dot */}
        <span className="flex items-center gap-1.5 font-mono text-xs" style={{ color: 'var(--text-3)' }}>
          <span className="w-2 h-2 rounded-full" style={{ background: tool.langColor }} />
          {tool.language}
        </span>
      </div>

      {/* Footer actions */}
      <div className="px-5 py-3 flex items-center gap-2"
        style={{ borderTop: '1px solid var(--border)' }}>
        <a href={tool.url} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-mono font-medium transition-colors hover:opacity-70"
          style={{ color: 'var(--electric)' }}>
          <Github className="w-3.5 h-3.5" /> View Code
        </a>
        {tool.paper && (
          <>
            <span style={{ color: 'var(--border-2)' }}>·</span>
            <span className="flex items-center gap-1 text-xs font-mono" style={{ color: 'var(--text-3)' }}>
              <BookOpen className="w-3 h-3" /> {tool.paper}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

export default async function ToolsPage() {
  const tools = await getTools();
  const featured = tools.filter(t => t.featured);
  const rest = tools.filter(t => !t.featured);

  return (
    <div className="pt-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 circuit-dots relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 0%, var(--electric-2), transparent)'
        }} />
        <div className="relative">
          <div className="section-tag">Open Source</div>
          <h1 className="section-head mb-4">
            Tools &{' '}
            <span className="gradient-text">Software</span>
          </h1>
          <p className="text-sm max-w-xl leading-relaxed" style={{ color: 'var(--text-2)' }}>
            Research software, attack toolkits, and security analysis frameworks released openly for the community.
            Every tool accompanies a peer-reviewed publication.
          </p>
          <a
            href="https://github.com/SEAL-IIT-KGP"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost mt-6 inline-flex"
            style={{ fontSize: '0.8rem' }}
          >
            <Github className="w-4 h-4" />
            github.com/SEAL-IIT-KGP
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">

        {/* Featured */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-6">
            <span className="mono-label">Featured Tools</span>
            <div className="flex-1 glow-line" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featured.map(t => <ToolCard key={t.name} tool={t} featured />)}
          </div>
        </div>

        {/* All tools */}
        {rest.length > 0 && (
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="mono-label">All Repositories</span>
              <div className="flex-1 glow-line" />
              <span className="font-mono text-xs" style={{ color: 'var(--text-3)' }}>{tools.length} total</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rest.map(t => <ToolCard key={t.name} tool={t} />)}
            </div>
          </div>
        )}

        {/* Categories legend */}
        <div className="mt-16 glass rounded-2xl p-6">
          <div className="mono-label mb-4">Research Categories</div>
          <div className="flex flex-wrap gap-2">
            {Object.keys(CATEGORY_COLORS).map(cat => (
              <CategoryPill key={cat} cat={cat} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
