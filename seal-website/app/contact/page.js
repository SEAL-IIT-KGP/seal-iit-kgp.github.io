import { Mail, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { FACULTY } from '../../lib/seedData';
import { fetchSheet, getField, splitField, normalizeUrl } from '../../lib/sheets';
import { localFacultyPhoto } from '../../lib/facultyPhotos';

export const metadata = { title: 'Contact – SEAL IIT Kharagpur' };
export const revalidate = 30;

const COLORS = ['from-sky-500 to-cyan-400', 'from-violet-500 to-purple-400', 'from-emerald-500 to-teal-400'];

async function getFacultyContacts() {
  const rows = await fetchSheet('Faculty');
  const source = rows?.length ? rows.map(normalizeFacultyContact) : FACULTY.map(normalizeSeedFacultyContact);
  return source.filter((f) => f.name);
}

function normalizeFacultyContact(row) {
  const areas = splitField(row, ['ResearchAreas', 'Research Areas', 'Area', 'Areas']);
  const title = getField(row, ['Title', 'Designation'], 'Professor');
  const name = getField(row, ['Name', 'Faculty Name', 'Professor']);
  return {
    name,
    role: getField(row, ['Role'], `${title}${areas[0] ? ` · ${areas[0]}` : ''}`),
    email: getField(row, ['Email', 'Mail']),
    url: normalizeUrl(getField(row, ['ProfileUrl', 'Profile URL', 'Website', 'Link'])),
    photo: getField(row, ['Photo', 'PhotoUrl', 'Photo URL']) || localFacultyPhoto(name),
  };
}

function normalizeSeedFacultyContact(f) {
  return {
    name: f.name,
    role: `${f.title}${f.researchAreas?.[0] ? ` · ${f.researchAreas[0]}` : ''}`,
    email: f.email || '',
    url: f.profileUrl,
    photo: f.photo || localFacultyPhoto(f.name),
  };
}

export default async function ContactPage() {
  const faculty = await getFacultyContacts();

  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="tag mb-4">Reach Out</div>
        <h1 className="text-5xl sm:text-7xl font-black text-white leading-none mb-4">Contact</h1>
        <p className="text-gray-400 max-w-xl text-lg">
          Research collaborations, student enquiries, and general questions about SEAL.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Faculty cards */}
          <div className="lg:col-span-3 space-y-4">
            {faculty.map((f, i) => (
              <div key={i} className="glass rounded-2xl p-8 flex items-start gap-6">
                {f.photo ? (
                  <img
                    src={f.photo}
                    alt={f.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-white/10 shrink-0"
                  />
                ) : (
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${COLORS[i % COLORS.length]} flex items-center justify-center text-white text-2xl font-black shrink-0`}>
                    {f.name.split(' ').pop()[0]}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[10px] text-electric/50 uppercase tracking-widest mb-1">{f.role}</div>
                  <h2 className="text-white font-bold text-xl mb-3">{f.name}</h2>
                  <div className="space-y-2">
                    {f.email && (
                      <a href={`mailto:${f.email}`}
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-electric transition-colors">
                        <Mail className="w-4 h-4 text-electric/40 shrink-0" />
                        {f.email}
                      </a>
                    )}
                    {f.url && (
                      <a href={f.url} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-electric transition-colors">
                        <ExternalLink className="w-4 h-4 text-electric/40 shrink-0" />
                        Faculty Profile
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Location */}
            <div className="glass rounded-2xl p-8">
              <div className="flex items-start gap-3 mb-6">
                <MapPin className="w-5 h-5 text-electric/60 mt-0.5 shrink-0" />
                <div>
                  <div className="font-mono text-[10px] text-electric/50 uppercase tracking-widest mb-1.5">Location</div>
                  <p className="text-white font-semibold mb-1">SEAL</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Department of Computer Science & Engineering<br />
                    Indian Institute of Technology Kharagpur<br />
                    Kharagpur, West Bengal – 721302, India
                  </p>
                </div>
              </div>
              <a href="https://www.google.co.in/maps/place/Indian+Institute+of+Technology+Kharagpur"
                target="_blank" rel="noopener noreferrer"
                className="btn-ghost text-sm">
                View on Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-4">
            {/* Map */}
            <div className="glass rounded-2xl overflow-hidden" style={{ height: 260 }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14767.5!2d87.3097!3d22.3149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d440150d0a9b7%3A0x2c0!2sIIT%20Kharagpur!5e0!3m2!1sen!2sin!4v1"
                width="100%" height="260"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)' }}
                allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="IIT Kharagpur"
              />
            </div>

            {/* Join box */}
            <div className="glass rounded-2xl p-7 relative overflow-hidden"
              style={{ borderColor: 'rgba(0,200,255,0.15)' }}>
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10 blur-2xl"
                style={{ background: 'radial-gradient(circle,#00c8ff,transparent)' }} />
              <div className="relative">
                <div className="font-mono text-xs text-electric/60 uppercase tracking-widest mb-3">Join SEAL</div>
                <h3 className="text-white font-bold text-xl mb-3">PhD & MS Positions</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  We welcome motivated students interested in hardware security, cryptography, and embedded systems.
                </p>
                <div className="space-y-2">
                  <a href="http://www.iitkgp.ac.in" target="_blank" rel="noopener noreferrer"
                    className="btn-ghost text-sm w-full justify-center">
                    IIT KGP Admissions <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link href="/people" className="btn-primary w-full justify-center text-sm">
                    Meet the Team <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
