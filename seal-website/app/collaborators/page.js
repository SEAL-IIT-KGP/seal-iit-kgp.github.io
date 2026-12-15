import { COLLABORATORS } from '../../lib/seedData';
import { fetchSheet, getField, countryToFlag } from '../../lib/sheets';

export const metadata = { title: 'Collaborators – SEAL IIT Kharagpur' };
export const revalidate = 30;

const TYPE_META = {
  industry: {
    label: 'Industry',
    color: 'var(--ctype-ind-bg)',
    border: 'var(--ctype-ind-bdr)',
    text: 'var(--ctype-ind-txt)',
    dot: 'var(--ctype-ind-dot)',
  },
  govt: {
    label: 'Government',
    color: 'var(--ctype-gov-bg)',
    border: 'var(--ctype-gov-bdr)',
    text: 'var(--ctype-gov-txt)',
    dot: 'var(--ctype-gov-dot)',
  },
  academia: {
    label: 'Academic Partners',
    color: 'var(--ctype-acad-bg)',
    border: 'var(--ctype-acad-bdr)',
    text: 'var(--ctype-acad-txt)',
    dot: 'var(--ctype-acad-dot)',
  },
};

// Sheet rows use human-friendly type names; map them to the internal keys above.
function normalizeType(raw) {
  const key = String(raw || '').trim().toLowerCase();
  if (key.startsWith('gov')) return 'govt';
  if (key.startsWith('acad')) return 'academia';
  return 'industry';
}

function normalizeCollaborator(row) {
  const country = getField(row, ['Country']);
  return {
    name: getField(row, ['Name']),
    type: normalizeType(getField(row, ['Type'])),
    country,
    flag: countryToFlag(country),
    area: getField(row, ['Area']),
    icon: getField(row, ['Icon'], '◆'),
  };
}

async function getCollaborators() {
  const sheet = await fetchSheet('Collaborators');
  if (sheet?.length) return sheet.map(normalizeCollaborator);
  return COLLABORATORS.map((c) => ({ ...c, flag: countryToFlag(c.country) }));
}

function CollabCard({ c }) {
  const meta = TYPE_META[c.type];
  return (
    <div
      className="glass rounded-2xl p-5 flex items-start gap-4 group transition-all duration-200 hover:-translate-y-0.5"
      style={{ '--hover-border': meta.border }}
    >
      {/* Hexagonal icon - silicon crystal structure for the institution */}
      <div
        className="shrink-0 w-12 h-12 flex items-center justify-center text-xl hex-clip font-bold transition-all duration-200"
        style={{ background: meta.color, color: meta.text, border: `1px solid ${meta.border}` }}
      >
        {c.icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-sm leading-snug" style={{ color: 'var(--text)' }}>{c.name}</h3>
          {c.flag && <span className="text-base shrink-0 mt-0.5">{c.flag}</span>}
        </div>
        <p className="text-xs mt-1 font-mono" style={{ color: meta.text, opacity: 0.8 }}>{c.area}</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>{c.country}</p>
      </div>
    </div>
  );
}

export default async function CollaboratorsPage() {
  const collaborators = await getCollaborators();
  const countries = [...new Set(collaborators.map(c => c.country))];
  const industry = collaborators.filter(c => c.type === 'industry');
  const govt     = collaborators.filter(c => c.type === 'govt');
  const academia = collaborators.filter(c => c.type === 'academia');

  return (
    <div className="pt-16">

      {/* Header with stats */}
      <div className="relative overflow-hidden">
        <div className="circuit-grid absolute inset-0 opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="section-tag">Global Network</div>
          <h1 className="section-head mb-4">
            Collaborators &<br />
            <span className="gradient-text">Partners</span>
          </h1>
          <p className="text-sm max-w-2xl leading-relaxed mb-10" style={{ color: 'var(--text-2)' }}>
            SEAL's research spans a global network of industry giants, government research agencies, and
            leading universities. Hardware security is a collaborative discipline - every line of defence
            requires multiple minds across borders.
          </p>

          {/* Quick stats: Partners = Industry + Academic + Government */}
          <div className="flex flex-wrap gap-6">
            {[
              { n: collaborators.length, label: 'Partners' },
              { n: industry.length,      label: 'Industry' },
              { n: academia.length,      label: 'Academic' },
              { n: govt.length,          label: 'Government' },
            ].map(({ n, label }) => (
              <div key={label}
                className="glass rounded-xl px-5 py-3 min-w-[80px] text-center">
                <div className="text-2xl font-black" style={{ color: 'var(--text)' }}>{n}</div>
                <div className="font-mono text-[9px] uppercase tracking-widest mt-0.5" style={{ color: 'var(--text-3)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">

        {/* Industry */}
        <section className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-2 h-2 rounded-full" style={{ background: TYPE_META.industry.dot, boxShadow: `0 0 6px ${TYPE_META.industry.dot}` }} />
            <span className="mono-label">{TYPE_META.industry.label}</span>
            <div className="flex-1 glow-line" />
            <span className="font-mono text-xs" style={{ color: 'var(--text-3)' }}>{industry.length}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {industry.map(c => <CollabCard key={c.name} c={c} />)}
          </div>
        </section>

        {/* Government */}
        <section className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-2 h-2 rounded-full" style={{ background: TYPE_META.govt.dot, boxShadow: `0 0 6px ${TYPE_META.govt.dot}` }} />
            <span className="mono-label">{TYPE_META.govt.label}</span>
            <div className="flex-1 glow-line" />
            <span className="font-mono text-xs" style={{ color: 'var(--text-3)' }}>{govt.length}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {govt.map(c => <CollabCard key={c.name} c={c} />)}
          </div>
        </section>

        {/* Academia */}
        <section className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <span className="w-2 h-2 rounded-full" style={{ background: TYPE_META.academia.dot, boxShadow: `0 0 6px ${TYPE_META.academia.dot}` }} />
            <span className="mono-label">{TYPE_META.academia.label}</span>
            <div className="flex-1 glow-line" />
            <span className="font-mono text-xs" style={{ color: 'var(--text-3)' }}>{academia.length}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {academia.map(c => <CollabCard key={c.name} c={c} />)}
          </div>
        </section>

        {/* Geographic spread - a simple world flag bar */}
        <div className="glass rounded-2xl p-8 mt-4">
          <div className="mono-label mb-5">Geographic Reach</div>
          <div className="flex flex-wrap gap-3">
            {countries.map(country => {
              const partner = collaborators.find(c => c.country === country);
              const count = collaborators.filter(c => c.country === country).length;
              return (
                <div key={country}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border-2)' }}>
                  {partner?.flag && <span>{partner.flag}</span>}
                  <span style={{ color: 'var(--text)' }} className="font-medium">{country}</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-3)' }}>×{count}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
