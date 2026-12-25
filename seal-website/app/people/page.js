import { ArrowUpRight } from 'lucide-react';
import { FACULTY, CURRENT_STUDENTS, ALUMNI, LAB_COORDINATOR } from '../../lib/seedData';
import { fetchSheet, getField, splitField, normalizeUrl } from '../../lib/sheets';
import { localFacultyPhoto } from '../../lib/facultyPhotos';

export const metadata = { title: 'People – SEAL IIT Kharagpur' };
export const revalidate = 30;

async function getPeopleData() {
  const [sheetsFaculty, sheetsPeople] = await Promise.allSettled([
    fetchSheet('Faculty'),
    fetchSheet('People'),
  ]);
  const faculty = sheetsFaculty.status === 'fulfilled' && sheetsFaculty.value?.length
    ? sheetsFaculty.value.map(normalizeFaculty) : FACULTY;
  const people = sheetsPeople.status === 'fulfilled' && sheetsPeople.value?.length
    ? sheetsPeople.value.map(normalizePerson)
    : [
        ...CURRENT_STUDENTS.map(s => ({
          name: s.name,
          course: s.degree,
          domain: s.researchArea,
          status: 'Active',
          currentPosition: '',
          profileUrl: normalizeUrl(s.profileUrl),
        })),
        ...ALUMNI.map(a => ({
          name: a.name,
          course: a.degree,
          domain: '',
          status: 'Alumni',
          currentPosition: a.currentPosition || '',
          profileUrl: normalizeUrl(a.profileUrl),
        })),
      ];
  return { faculty, people };
}

function normalizeFaculty(row) {
  const name = getField(row, ['Name', 'Faculty Name', 'Professor']);
  return {
    name,
    title: getField(row, ['Title', 'Designation'], 'Professor'),
    department: getField(row, ['Department'], 'Department of Computer Science & Engineering'),
    institute: getField(row, ['Institute'], 'IIT Kharagpur'),
    profileUrl: normalizeUrl(getField(row, ['ProfileUrl', 'Profile URL', 'Website', 'Link'])),
    researchAreas: splitField(row, ['ResearchAreas', 'Research Areas', 'Area', 'Areas']),
    photo: getField(row, ['Photo', 'PhotoUrl', 'Photo URL']) || localFacultyPhoto(name),
  };
}

function normalizePerson(row) {
  return {
    name: getField(row, ['Name', 'Student Name', 'Alumni Name']),
    course: getField(row, ['Course', 'Degree']),
    domain: getField(row, ['Domain', 'ResearchArea', 'Research Area']),
    status: getField(row, ['Status'], 'Active'),
    currentPosition: getField(row, ['CurrentPosition', 'Current Position']),
    profileUrl: normalizeUrl(getField(row, ['ProfileUrl', 'Profile URL', 'Website', 'Homepage', 'Link'])),
  };
}

const DEG_STYLE = {
  'PhD': 'border-sky-500/30 text-sky-300 bg-sky-500/5',
  'Sponsored PhD': 'border-indigo-500/30 text-indigo-300 bg-indigo-500/5',
  'MS': 'border-purple-500/30 text-purple-300 bg-purple-500/5',
  'MTech': 'border-emerald-500/30 text-emerald-300 bg-emerald-500/5',
  'BTech': 'border-orange-500/30 text-orange-300 bg-orange-500/5',
  'PostDoc': 'border-cyan-500/30 text-cyan-300 bg-cyan-500/5',
  'Research Staff': 'border-amber-500/30 text-amber-300 bg-amber-500/5',
};

function degStyle(deg) {
  return DEG_STYLE[deg] || 'border-white/10 text-gray-400 bg-white/5';
}

function initials(name) {
  return (name || '').split(' ').filter(Boolean).map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

const AVATAR_GRADIENTS = [
  'from-sky-500 to-cyan-400',
  'from-purple-500 to-indigo-400',
  'from-emerald-500 to-teal-400',
  'from-orange-500 to-amber-400',
  'from-pink-500 to-rose-400',
  'from-violet-500 to-purple-400',
];

// Renders as a link to the person's homepage when ProfileUrl is set,
// otherwise a plain non-interactive card.
function PersonLink({ url, className, children }) {
  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return <div className={className}>{children}</div>;
}

export default async function PeoplePage() {
  const { faculty, people } = await getPeopleData();

  const isActive = (person) => String(person.status || '').trim().toLowerCase().startsWith('active');
  const students = people.filter(isActive);
  const alumni = people.filter(person => !isActive(person));

  const researchScholars = students.filter(p => {
    const course = p.course || '';
    return course.includes('PhD') || course === 'MS' || course === 'PostDoc' || course === 'Research Staff';
  });
  const mastersStudents = students.filter(p => ['MTech', 'BTech'].includes(p.course));

  return (
    <div className="pt-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="tag mb-4">The Team</div>
        <h1 className="text-5xl sm:text-7xl font-black text-white leading-none mb-4">
          People
        </h1>
        <p className="text-gray-400 max-w-xl text-lg">
          Researchers, scholars, and alumni building the future of hardware security.
        </p>
      </div>

      {/* ── FACULTY ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-xs text-electric/60 uppercase tracking-widest">Faculty</span>
          <div className="flex-1 glow-line" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faculty.map((f, i) => (
            <a key={f.name} href={f.profileUrl} target="_blank" rel="noopener noreferrer"
              className="glass rounded-2xl p-8 flex gap-6 group">
              <div className="shrink-0">
                {f.photo ? (
                  <img
                    src={f.photo}
                    alt={f.name}
                    className="w-24 h-24 rounded-2xl object-cover border border-white/10"
                  />
                ) : (
                  <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]} flex items-center justify-center text-white text-3xl font-black`}>
                    {f.name.split(' ').pop()[0]}
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-[10px] text-electric/50 uppercase tracking-widest mb-1.5">
                  {f.title} · CSE, IIT KGP
                </div>
                <h2 className="text-white font-bold text-xl group-hover:text-electric transition-colors leading-tight mb-3">
                  {f.name}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(f.researchAreas || []).map(a => (
                    <span key={a} className={`badge border text-xs font-mono ${degStyle('PhD')}`}>{a}</span>
                  ))}
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-electric transition-colors shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* ── LAB ADMINISTRATION ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-xs text-electric/60 uppercase tracking-widest">Lab Administration</span>
          <div className="flex-1 glow-line" />
        </div>
        <div className="glass rounded-2xl p-8 flex gap-6 items-center max-w-2xl">
          {LAB_COORDINATOR.photo ? (
            <img
              src={LAB_COORDINATOR.photo}
              alt={LAB_COORDINATOR.name}
              className="w-24 h-24 rounded-2xl object-cover border border-white/10 shrink-0"
            />
          ) : (
            <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${AVATAR_GRADIENTS[0]} flex items-center justify-center text-white text-3xl font-black shrink-0`}>
              {initials(LAB_COORDINATOR.name)}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="font-mono text-[10px] text-electric/50 uppercase tracking-widest mb-1.5">
              {LAB_COORDINATOR.title} · SEAL, IIT KGP
            </div>
            <h2 className="text-white font-bold text-xl leading-tight mb-2">
              {LAB_COORDINATOR.name}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              {LAB_COORDINATOR.blurb}
            </p>
          </div>
        </div>
      </section>

      {/* ── RESEARCH MEMBERS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-xs text-electric/60 uppercase tracking-widest">PhD, MS, PostDocs & Research Staff</span>
          <div className="flex-1 glow-line" />
          <span className="font-mono text-xs text-gray-600">{researchScholars.length}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {researchScholars.map((s, i) => (
            <PersonLink key={i} url={s.profileUrl}
              className={`glass rounded-xl p-5 group hover:bg-white/[0.04] transition-all block ${s.profileUrl ? 'cursor-pointer' : ''}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]} flex items-center justify-center text-white text-sm font-bold`}>
                  {initials(s.name)}
                </div>
                <span className={`badge border text-xs ${degStyle(s.course)}`}>{s.course}</span>
                {s.profileUrl && <ArrowUpRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-electric transition-colors ml-auto shrink-0" />}
              </div>
              <h3 className="text-white text-sm font-semibold leading-snug">{s.name}</h3>
              {s.domain && <p className="text-gray-500 text-xs mt-1 leading-snug">{s.domain}</p>}
            </PersonLink>
          ))}
        </div>
      </section>

      {/* ── MASTERS ── */}
      {mastersStudents.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-xs text-electric/60 uppercase tracking-widest">MTech & BTech</span>
            <div className="flex-1 glow-line" />
            <span className="font-mono text-xs text-gray-600">{mastersStudents.length}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {mastersStudents.map((s, i) => (
              <PersonLink key={i} url={s.profileUrl}
                className={`glass rounded-xl p-5 block ${s.profileUrl ? 'cursor-pointer group' : ''}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${AVATAR_GRADIENTS[(i + 2) % AVATAR_GRADIENTS.length]} flex items-center justify-center text-white text-sm font-bold`}>
                    {initials(s.name)}
                  </div>
                  <span className={`badge border text-xs ${degStyle(s.course)}`}>{s.course}</span>
                  {s.profileUrl && <ArrowUpRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-electric transition-colors ml-auto shrink-0" />}
                </div>
                <h3 className="text-white text-sm font-medium">{s.name}</h3>
              </PersonLink>
            ))}
          </div>
        </section>
      )}

      {/* ── ALUMNI ── */}
      <section className="border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-xs text-electric/60 uppercase tracking-widest">Alumni</span>
            <div className="flex-1 glow-line" />
            <span className="font-mono text-xs text-gray-600">{alumni.length}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {alumni.map((a, i) => (
              <PersonLink key={i} url={a.profileUrl}
                className={`glass rounded-xl px-5 py-4 flex items-center gap-3 ${a.profileUrl ? 'cursor-pointer group' : ''}`}>
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 text-xs font-bold shrink-0">
                  {initials(a.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-white text-sm font-medium truncate">{a.name}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`badge border text-xs ${degStyle(a.course)}`}>{a.course}</span>
                    {a.currentPosition && <span className="text-gray-500 text-xs truncate">{a.currentPosition}</span>}
                  </div>
                </div>
                {a.profileUrl && <ArrowUpRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-electric transition-colors shrink-0" />}
              </PersonLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
