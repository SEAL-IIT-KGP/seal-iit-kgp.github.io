import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import SealLogo from '../components/SealLogo';
import { RESEARCH_AREAS, PAPERS, NEWS, FACULTY, CURRENT_STUDENTS, PATENTS } from '../lib/seedData';
import { fetchSheet, getField, splitField, normalizeUrl } from '../lib/sheets';
import { localFacultyPhoto } from '../lib/facultyPhotos';
import { withBasePath } from '../lib/basePath';

export const revalidate = 30;
const FOUNDING_YEAR = 2008;

async function getHomeData() {
  const [n, p, f, s, pt] = await Promise.allSettled([
    fetchSheet('News'), fetchSheet('Papers'), fetchSheet('Faculty'), fetchSheet('People'), fetchSheet('Patents'),
  ]);
  const papers = p.status === 'fulfilled' && p.value?.length ? p.value : PAPERS;
  const researchers = s.status === 'fulfilled' && s.value?.length
    ? s.value.filter(row => String(getField(row, ['Status'], 'Active')).trim().toLowerCase().startsWith('active'))
    : CURRENT_STUDENTS;
  const patents = pt.status === 'fulfilled' && pt.value?.length ? pt.value : PATENTS;
  return {
    news: n.status === 'fulfilled' && n.value?.length ? n.value : NEWS,
    papers,
    faculty: f.status === 'fulfilled' && f.value?.length ? f.value.map(normalizeFaculty) : FACULTY,
    stats: {
      papers: papers.length,
      researchers: researchers.length,
      patents: patents.length,
      years: new Date().getFullYear() - FOUNDING_YEAR,
    },
  };
}

function normalizeFaculty(row) {
  return {
    name: getField(row, ['Name', 'Faculty Name', 'Professor']),
    title: getField(row, ['Title', 'Designation'], 'Professor'),
    department: getField(row, ['Department'], 'Department of Computer Science & Engineering'),
    institute: getField(row, ['Institute'], 'IIT Kharagpur'),
    profileUrl: normalizeUrl(getField(row, ['ProfileUrl', 'Profile URL', 'Website', 'Link'])),
    researchAreas: splitField(row, ['ResearchAreas', 'Research Areas', 'Area', 'Areas']),
    photo: getField(row, ['Photo', 'PhotoUrl', 'Photo URL']) || localFacultyPhoto(getField(row, ['Name', 'Faculty Name', 'Professor'])),
  };
}

// Research area icon - hand-crafted SVG paths meaningful to each topic
const AREA_SVGS = {
  'Cryptographic Hardware Design': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <path d="M7 7h2v2H7zM11 7h2v2h-2zM15 7h2v2h-2z"/>
      <path d="M7 11h2v6H7zM11 11h6v2h-6zM15 13h2v4h-2z"/>
    </svg>
  ),
  'Side-Channel Attacks': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <polyline points="2,18 6,10 9,14 12,6 15,12 18,8 22,16"/>
    </svg>
  ),
  'Physically Unclonable Functions': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M12 2L12 4M12 20L12 22M2 12L4 12M20 12L22 12"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="12" cy="12" r="8" strokeDasharray="2 3"/>
    </svg>
  ),
  'Hardware Trojans': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M12 2L3 7v10l9 5 9-5V7L12 2z"/>
      <path d="M12 8v4M12 16h.01" strokeLinecap="round"/>
    </svg>
  ),
  'Lightweight Cryptography': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
      <path d="M8 12l2 2 4-4"/>
    </svg>
  ),
  'Boolean Functions for Cryptography': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <text x="3" y="18" fontSize="14" fontFamily="monospace" stroke="currentColor" strokeWidth="0.5" fill="currentColor">f(x)</text>
    </svg>
  ),
  'Micro-architectural Attacks': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <rect x="2" y="6" width="20" height="12" rx="1"/>
      <path d="M6 6V4M10 6V4M14 6V4M18 6V4"/>
      <path d="M6 18v2M10 18v2M14 18v2M18 18v2"/>
      <path d="M8 10h8M8 14h5"/>
    </svg>
  ),
  'IoT Security': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
      <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
      <circle cx="12" cy="20" r="1" fill="currentColor"/>
    </svg>
  ),
};

// Bento layout config: each card has a specific "weight" - some are tall, some wide
// This is intentional - important research areas get more visual space
const BENTO = [
  { area: RESEARCH_AREAS[0], span: 'md:col-span-2 md:row-span-2', size: 'large' },  // Crypto HW - biggest, most core
  { area: RESEARCH_AREAS[1], span: 'md:col-span-1',               size: 'small' },  // Side-channel
  { area: RESEARCH_AREAS[2], span: 'md:col-span-1',               size: 'small' },  // PUFs
  { area: RESEARCH_AREAS[3], span: 'md:col-span-2',               size: 'medium' }, // HW Trojans - wide, important
  { area: RESEARCH_AREAS[4], span: 'md:col-span-1',               size: 'small' },  // Lightweight
  { area: RESEARCH_AREAS[5], span: 'md:col-span-1',               size: 'small' },  // Boolean
  { area: RESEARCH_AREAS[6], span: 'md:col-span-1',               size: 'small' },  // Micro-arch
  { area: RESEARCH_AREAS[7], span: 'md:col-span-1',               size: 'small' },  // IoT
];

// Satellite research-area badges orbiting the hero chip. Icons are icons8.com PNGs
// (attribution: icons8.com), recolored to the site's electric cyan and stored in
// public/images/orbit. Themes chosen from the lab's actual recent publications
// (Google Scholar, sorted by pub date) rather than guessed: Side-Channel,
// Post-Quantum/FHE and PUF are the three most frequent across the last ~60 papers,
// followed by Fault Injection, Adversarial ML and LLM-for-hardware-security,
// alongside the original Trojan/TEE/Micro-arch pillars.
const ORBIT_NODES = [
  { label: 'Side-Channel', angle: -90, img: 'side-channel.png' },
  { label: 'Fault Injection', angle: -50, img: 'fault-injection.png' },
  { label: 'PUF', angle: -10, img: 'puf.png' },
  { label: 'Post-Quantum', angle: 30, img: 'post-quantum.png' },
  { label: 'TEE', angle: 70, img: 'tee.png' },
  { label: 'Micro-arch', angle: 110, img: 'micro-arch.png' },
  { label: 'Trojan', angle: 150, img: 'trojan.png' },
  { label: 'LLM Security', angle: 190, img: 'llm-security.png' },
  { label: 'Adversarial ML', angle: 230, img: 'adversarial-ml.png' },
];

function orbitPoint(cx, cy, r, deg) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function orbitLabelPlacement(deg) {
  const rad = (deg * Math.PI) / 180;
  return Math.sin(rad) < 0 ? 'top' : 'bottom';
}

function SecurityHeroVisual() {
  const cx = 280, cy = 280, nodeR = 190;
  return (
    <div className="security-hero-visual relative w-full max-w-[44rem] aspect-square xl:translate-x-10 2xl:translate-x-20">
      <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 560 560" fill="none" aria-hidden="true">
        <circle cx={cx} cy={cy} r="128" stroke="var(--electric)" strokeOpacity="0.1" strokeWidth="10" />
        <circle cx={cx} cy={cy} r="248" stroke="var(--electric)" strokeOpacity="0.22" strokeWidth="4"
          className="security-outer-ring" />
      </svg>

      {ORBIT_NODES.map(({ label, angle, img }) => {
        const p = orbitPoint(cx, cy, nodeR, angle);
        const labelPlacement = orbitLabelPlacement(angle);
        return (
          <div
            key={label}
            className={`orbit-node orbit-node-${labelPlacement} absolute flex items-center justify-center`}
            style={{
              left: `${(p.x / 560) * 100}%`,
              top: `${(p.y / 560) * 100}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="orbit-badge flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBasePath(`/images/orbit/${img}`)} alt={label} className="w-6 h-6 object-contain" />
            </div>
            <span className="orbit-label font-mono text-[8px] uppercase tracking-wider whitespace-nowrap text-center"
              style={{ color: 'var(--text-3)' }}>{label}</span>
          </div>
        );
      })}

      <div className="absolute inset-0 flex items-center justify-center" style={{ color: 'var(--electric)' }}>
        <div className="security-logo-core">
          <SealLogo size={236} />
        </div>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const { news, papers, faculty, stats } = await getHomeData();
  const recent = [...papers].sort((a, b) => (Number(getField(b, ['Year'])) || 0) - (Number(getField(a, ['Year'])) || 0)).slice(0, 5);
  const latestNews = news.slice(0, 3);

  return (
    <div>

      {/* ═══════════════════════════════════════════════
          HERO
          The first impression. Everything here earns
          its place - logo, name, mission, numbers.
          Circuit grid = the medium we work in.
          The central glow = energy of active research.
      ══════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col justify-center circuit-grid noise overflow-hidden">

        {/* Radial energy field - the lab's "aura" */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[52%] left-[70%] -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full"
            style={{ background: 'radial-gradient(ellipse, rgba(0,229,255,0.14) 0%, rgba(0,229,255,0.06) 32%, transparent 70%)' }} />
        </div>
        <div className="relative max-w-[88rem] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16" style={{ zIndex: 20 }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left: Identity */}
            <div>
              {/* The lab identifier strip */}
              <div className="animate-fade-up flex items-center gap-3 mb-8">
                <div className="h-px w-8" style={{ background: 'var(--electric)' }} />
                <span className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: 'var(--electric)', opacity: 0.7 }}>
                  Secured Embedded Architecture Laboratory
                </span>
              </div>

              {/* SEAL - massive, confident, unmistakable */}
              <h1 className="animate-fade-up-1 display-text mb-3"
                style={{ fontSize: 'clamp(5rem, 14vw, 10rem)', letterSpacing: '-0.04em', color: '#f1f5f9' }}>
                SEAL
              </h1>

              {/* Mission */}
              <p className="animate-fade-up-2 text-base leading-relaxed max-w-lg mb-2" style={{ color: '#94a3b8' }}>
                Where silicon meets adversarial thinking. We break hardware to understand
                how to build it unbreakable - from cryptographic co-processors to
                micro-architectural defences.
              </p>
              <p className="animate-fade-up-2 font-mono text-xs mb-8" style={{ color: '#3f5068' }}>
                Dept. of Computer Science & Engineering · IIT Kharagpur · Est. ~2008
              </p>

              {/* CTAs */}
              <div className="animate-fade-up-3 flex flex-wrap gap-3 mb-12">
                <Link href="/publications" className="btn-primary">
                  Research Papers <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/tools" className="btn-ghost hero-tools-btn">
                  <Github className="hero-tools-icon w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  <span>Open Source Tools</span>
                </Link>
              </div>

              {/* Stats - each number tells a story */}
              <div className="animate-fade-up-4 grid grid-cols-4 gap-6 pt-8">
                {[
                  { n: `${stats.papers}+`,      label: 'Papers',     sub: 'CHES · CCS · USENIX' },
                  { n: `${stats.researchers}+`, label: 'Researchers', sub: 'PhD, MS, PostDocs & Staff' },
                  { n: `${stats.patents}+`,     label: 'Patents',     sub: 'Filed & granted' },
                  { n: `${stats.years}+`,       label: 'Years',       sub: 'Of hardware security' },
                ].map(({ n, label, sub }) => (
                  <div key={label}>
                    <div className="font-black text-white leading-none mb-1"
                      style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--text)' }}>{n}</div>
                    <div className="font-semibold text-xs" style={{ color: 'var(--text)' }}>{label}</div>
                    <div className="font-mono text-[9px] mt-0.5 line-clamp-1" style={{ color: 'var(--text-3)' }}>{sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: The SEAL Logo - large, glowing, alive */}
            <div className="hidden lg:flex items-center justify-end">
              <SecurityHeroVisual />
            </div>
          </div>
        </div>

      </section>

      {/* ═══════════════════════════════════════════════
          RESEARCH AREAS - BENTO GRID
          Different card sizes are intentional:
          Cryptographic Hardware = SEAL's oldest & deepest work → largest card
          Hardware Trojans = emerging, broad → wide card
          Others = focused specialisms → compact
      ══════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="section-tag">Research</div>
            <h2 className="section-head">What We Study</h2>
          </div>
          <p className="hidden md:block text-sm max-w-xs text-right leading-relaxed" style={{ color: 'var(--text-2)' }}>
            Eight interlocking areas across the hardware security landscape.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[140px]">
          {BENTO.map(({ area, span, size }) => {
            const Icon = AREA_SVGS[area.title];
            return (
              <div key={area.title}
                className={`glass rounded-2xl p-5 flex flex-col justify-between group cursor-default transition-all duration-300 hover:-translate-y-0.5 ${span}`}>
                <div style={{ color: 'var(--electric)', opacity: 0.5 }} className="group-hover:opacity-100 transition-opacity">
                  {Icon || <span className="text-2xl">◈</span>}
                </div>
                <div>
                  <h3 className={`font-bold leading-snug mb-1 ${size === 'large' ? 'text-xl' : 'text-sm'}`}
                    style={{ color: 'var(--text)' }}>
                    {area.title}
                  </h3>
                  {size !== 'small' && (
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>
                      {area.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FACULTY
          Each faculty member gets a profile that conveys
          expertise and approachability for prospective
          students browsing the site.
      ══════════════════════════════════════════════════ */}
      <section style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="section-tag">Leadership</div>
              <h2 className="section-head">Faculty</h2>
            </div>
            <Link href="/people" className="font-mono text-xs flex items-center gap-1.5 transition-opacity hover:opacity-70"
              style={{ color: 'var(--electric)' }}>
              Full Team <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faculty.map((f, i) => (
              <a key={f.name} href={f.profileUrl} target="_blank" rel="noopener noreferrer"
                className="glass rounded-2xl p-7 flex gap-6 group">
                {/* Avatar */}
                <div className="shrink-0">
                  {f.photo ? (
                    <img
                      src={f.photo}
                      alt={f.name}
                      className="w-20 h-20 rounded-2xl object-cover border"
                      style={{ borderColor: 'var(--border-2)' }}
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black"
                      style={{
                        background: i === 0
                          ? 'linear-gradient(135deg, var(--electric) 0%, #0891b2 100%)'
                          : 'linear-gradient(135deg, var(--purple) 0%, #4f46e5 100%)',
                        color: '#000',
                      }}>
                      {f.name.split(' ').pop()[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: 'var(--text-3)' }}>
                    {f.title} · IIT Kharagpur
                  </div>
                  <h3 className="font-bold text-xl leading-tight mb-1 hover-electric transition-colors" style={{ color: 'var(--text)' }}>
                    {f.name}
                  </h3>
                  <p className="text-sm mb-3" style={{ color: 'var(--text-2)' }}>{f.department}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(f.researchAreas || []).map(a => (
                      <span key={a} className="badge font-mono text-xs"
                        style={{ background: 'var(--surface-2)', borderColor: 'var(--border-2)', color: 'var(--text-2)' }}>
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0 mt-1 transition-colors hover-electric" style={{ color: 'var(--text-3)' }} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          RECENT PUBLICATIONS
          Numbered list - researcher-friendly, dense.
          Publication is the currency of academia.
      ══════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="section-tag">Output</div>
            <h2 className="section-head">Recent Publications</h2>
          </div>
          <Link href="/publications" className="font-mono text-xs flex items-center gap-1.5 hover:opacity-70 transition-opacity"
            style={{ color: 'var(--electric)' }}>
            All Papers <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-2">
          {recent.map((p, i) => {
            const type = getField(p, ['Type'], 'conference').toLowerCase();
            const title = getField(p, ['Title']);
            const authors = getField(p, ['Authors']);
            const venue = getField(p, ['Venue', 'Publication Venue']);
            const year = getField(p, ['Year']);
            return (
              <div key={i}
                className="glass rounded-xl px-5 py-4 flex items-start gap-5 group hover:-translate-y-px transition-all">
                <span className="font-mono text-xs w-5 shrink-0 mt-0.5 text-right"
                  style={{ color: 'var(--text-3)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium leading-snug mb-1 transition-colors"
                    style={{ color: 'var(--text)' }}>
                    {title}
                  </h3>
                  <p className="text-xs line-clamp-1" style={{ color: 'var(--text-3)' }}>
                    {authors}
                  </p>
                </div>
                <div className="shrink-0 text-right hidden sm:block">
                  <span className="badge text-xs font-mono"
                    style={{
                      background: type === 'journal' ? 'var(--pub-journal-bg)' : 'var(--pub-conf-bg)',
                      borderColor: type === 'journal' ? 'var(--pub-journal-bdr)' : 'var(--pub-conf-bdr)',
                      color: type === 'journal' ? 'var(--pub-journal-txt)' : 'var(--pub-conf-txt)',
                    }}>
                    {type}
                  </span>
                  <div className="font-mono text-xs mt-1" style={{ color: 'var(--text-3)' }}>
                    {venue} · {year}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          NEWS
      ══════════════════════════════════════════════════ */}
      {latestNews.length > 0 && (
        <section style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--border)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="section-tag">Updates</div>
                <h2 className="section-head">Latest News</h2>
              </div>
              <Link href="/news" className="font-mono text-xs flex items-center gap-1.5 hover:opacity-70 transition-opacity"
                style={{ color: 'var(--electric)' }}>
                All News <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {latestNews.map((item, i) => (
                <div key={i} className="glass rounded-2xl p-6 flex flex-col gap-3">
                  <div className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--electric)', opacity: 0.6 }}>
                    {item.date || item.Date || 'News'}
                  </div>
                  <h3 className="font-bold text-base leading-snug flex-1" style={{ color: 'var(--text)' }}>
                    {item.headline || item.Headline}
                  </h3>
                  {(item.link || item.Link) && (
                    <a href={normalizeUrl(item.link || item.Link)} target="_blank" rel="noopener noreferrer"
                      className="font-mono text-xs flex items-center gap-1 transition-opacity hover:opacity-70 mt-auto"
                      style={{ color: 'var(--electric)' }}>
                      Read more <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════
          CTA - Join
          Recruiting the next generation of defenders.
      ══════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="glass rounded-3xl p-10 md:p-16 relative overflow-hidden"
          style={{ borderColor: 'var(--electric)', borderWidth: '1px', opacity: 1 }}>
          <div className="absolute -right-20 -top-20 w-60 h-60 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, var(--electric-2) 0%, transparent 70%)' }} />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="section-tag">Join the Lab</div>
              <h2 className="font-black text-3xl md:text-4xl mb-3 leading-tight" style={{ color: 'var(--text)' }}>
                Defend Hardware.<br />
                <span className="gradient-text">Build the Future.</span>
              </h2>
              <p className="text-sm leading-relaxed max-w-md" style={{ color: 'var(--text-2)' }}>
                We recruit PhD and MS scholars passionate about the security of physical computing systems.
                If you think in circuits and worry about adversaries, you belong here.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/contact" className="btn-primary">Get in Touch <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/people" className="btn-ghost">Meet the Team</Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
