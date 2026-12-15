'use client';
import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ExternalLink } from 'lucide-react';
import { getField, normalizeUrl } from '../../lib/fields';

const TYPE_STYLE = {
  journal: 'border-violet-500/30 text-violet-300 bg-violet-500/5',
  conference: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/5',
  book: 'border-amber-500/30 text-amber-300 bg-amber-500/5',
  others: 'border-sky-500/30 text-sky-300 bg-sky-500/5',
};

const STATUS_STYLE = {
  Granted: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/5',
  Filed: 'border-sky-500/30 text-sky-300 bg-sky-500/5',
  Submitted: 'border-amber-500/30 text-amber-300 bg-amber-500/5',
};

function normalizeType(value) {
  const type = String(value || 'conference').trim().toLowerCase();
  if (['journal', 'journals', 'juornal'].includes(type)) return 'journal';
  if (['conference', 'conf', 'conferences'].includes(type)) return 'conference';
  if (['book', 'books', 'chapter', 'book chapter'].includes(type)) return 'book';
  return 'others';
}

function paperFields(p) {
  return {
    title: getField(p, ['Title', 'Paper Title', 'Publication Title']),
    authors: getField(p, ['Authors', 'Author']),
    type: normalizeType(getField(p, ['Type', 'Publication Type'], 'conference')),
    venue: getField(p, ['Venue', 'Publication Venue', 'Conference Venue', 'Journal', 'Conference']),
    year: getField(p, ['Year']),
    dateTime: getField(p, ['DateTime', 'Date Time', 'Hosting Date Time', 'Hosting Date/Time', 'Conference Date Time', 'Publication Date Time', 'Date', 'Publication Date', 'Conference Date']),
    venueLink: normalizeUrl(getField(p, ['VenueLink', 'Venue Link', 'Conference Venue Link', 'Conference Link', 'Event Link'])),
    publicationLink: normalizeUrl(getField(p, ['Link', 'Publication Link', 'Paper Link', 'DOI', 'URL'])),
  };
}

export default function PublicationsClient({ papers, patents }) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [tab, setTab] = useState('papers');

  const years = useMemo(() => {
    const ys = [...new Set(papers.map(p => paperFields(p).year).filter(Boolean))].sort((a, b) => Number(b) - Number(a));
    return ys;
  }, [papers]);

  const filtered = useMemo(() => {
    return papers.filter(p => {
      const fields = paperFields(p);
      const title = fields.title.toLowerCase();
      const authors = fields.authors.toLowerCase();
      const venue = fields.venue.toLowerCase();
      const q = search.toLowerCase();
      const matchSearch = !q || title.includes(q) || authors.includes(q) || venue.includes(q);
      const matchType = typeFilter === 'all' || fields.type === typeFilter;
      const matchYear = yearFilter === 'all' || String(fields.year) === yearFilter;
      return matchSearch && matchType && matchYear;
    });
  }, [papers, search, typeFilter, yearFilter]);

  const grouped = useMemo(() => {
    const g = {};
    filtered.forEach(p => {
      const y = String(paperFields(p).year || 'Unknown');
      if (!g[y]) g[y] = [];
      g[y].push(p);
    });
    return Object.entries(g).sort(([a], [b]) => Number(b) - Number(a));
  }, [filtered]);

  return (
    <div className="pt-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="tag mb-4">Research Output</div>
        <h1 className="text-5xl sm:text-7xl font-black text-white leading-none mb-4">
          Publications
        </h1>
        <div className="flex flex-wrap gap-5 mt-6">
          {[
            { n: papers.length, label: 'Papers' },
            { n: patents.length, label: 'Patents' },
            { n: years.length, label: 'Years' },
          ].map(({ n, label }) => (
            <div key={label} className="glass rounded-xl px-5 py-3 text-center min-w-[80px]">
              <div className="text-2xl font-black text-white">{n}</div>
              <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex gap-1 p-1 glass rounded-xl w-fit">
          {['papers', 'patents'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                tab === t ? 'bg-electric text-black font-semibold' : 'text-gray-400 hover:text-white'
              }`}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {tab === 'papers' && (
          <>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input
                  type="text"
                  placeholder="Search title, authors, venue…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full glass rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-electric/50 border border-white/5"
                />
              </div>
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gray-600" />
                <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
                  className="glass rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none border border-white/5 bg-transparent">
                  <option value="all" className="bg-[#02060f]">All Types</option>
                  <option value="journal" className="bg-[#02060f]">Journal</option>
                  <option value="conference" className="bg-[#02060f]">Conference</option>
                  <option value="book" className="bg-[#02060f]">Book</option>
                  <option value="others" className="bg-[#02060f]">Others</option>
                </select>
                <select value={yearFilter} onChange={e => setYearFilter(e.target.value)}
                  className="glass rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none border border-white/5 bg-transparent">
                  <option value="all" className="bg-[#02060f]">All Years</option>
                  {years.map(y => (
                    <option key={y} value={y} className="bg-[#02060f]">{y}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="font-mono text-xs text-gray-600 mb-8 uppercase tracking-widest">
              {filtered.length} / {papers.length} results
            </div>

            {grouped.length === 0 ? (
              <div className="text-center py-24 text-gray-600 font-mono">No results found.</div>
            ) : (
              <div className="space-y-12">
                {grouped.map(([year, pubs]) => (
                  <div key={year}>
                    <div className="flex items-center gap-4 mb-5">
                      <h2 className="text-3xl font-black text-white">{year}</h2>
                      <div className="flex-1 glow-line" />
                      <span className="font-mono text-xs text-gray-600">{pubs.length}</span>
                    </div>
                    <div className="space-y-2">
                      {pubs.map((p, i) => {
                        const fields = paperFields(p);
                        const type = fields.type;
                        const colorClass = TYPE_STYLE[type] || TYPE_STYLE.conference;
                        return (
                          <div key={i} className="glass rounded-xl px-6 py-4 flex items-start gap-5 group hover:bg-white/[0.04] transition-all">
                            <div className="w-16 shrink-0 pt-0.5">
                              <span className={`badge border text-xs font-mono ${colorClass}`}>
                                {type === 'conference' ? 'conf' : type}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              {fields.publicationLink ? (
                                <a href={fields.publicationLink} target="_blank" rel="noopener noreferrer"
                                  className="text-white text-sm font-medium leading-snug hover:text-electric transition-colors flex items-start gap-1 group/link">
                                  {fields.title}
                                  <ExternalLink className="w-3 h-3 shrink-0 mt-0.5 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                                </a>
                              ) : (
                                <h3 className="text-white text-sm font-medium leading-snug">{fields.title}</h3>
                              )}
                              <p className="text-gray-500 text-xs mt-1 line-clamp-1">{fields.authors}</p>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                                {fields.venue && (
                                  fields.venueLink ? (
                                    <a href={fields.venueLink} target="_blank" rel="noopener noreferrer"
                                      className="text-electric/70 text-xs font-mono hover:text-electric inline-flex items-center gap-1">
                                      {fields.venue} <ExternalLink className="w-3 h-3" />
                                    </a>
                                  ) : (
                                    <span className="text-electric/60 text-xs font-mono">{fields.venue}</span>
                                  )
                                )}
                                {fields.dateTime && (
                                  <span className="text-gray-500 text-xs font-mono">{fields.dateTime}</span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {tab === 'patents' && (
          <div className="space-y-3">
            {patents.map((pat, i) => {
              const status = pat.status || pat.Status || '';
              const styleClass = STATUS_STYLE[status] || 'border-white/10 text-gray-400 bg-white/5';
              return (
                <div key={i} className="glass rounded-xl px-6 py-5 flex items-start gap-5">
                  <div className="font-mono text-xs text-gray-600 w-6 shrink-0 mt-0.5 text-center">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-sm leading-snug mb-1">
                      {pat.title || pat.Title}
                    </h3>
                    <p className="text-gray-500 text-xs">{pat.inventors || pat.Inventors}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      {(pat.patentNumber || pat.PatentNumber) && (
                        <span className="font-mono text-xs text-electric/70">
                          {pat.patentNumber || pat.PatentNumber}
                        </span>
                      )}
                      {(pat.year || pat.Year) && (
                        <span className="text-gray-600 text-xs font-mono">{pat.year || pat.Year}</span>
                      )}
                      {status && (
                        <span className={`badge border text-xs ${styleClass}`}>{status}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
