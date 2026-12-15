import { ArrowUpRight } from 'lucide-react';
import { NEWS } from '../../lib/seedData';
import { fetchSheet, normalizeUrl } from '../../lib/sheets';

export const metadata = { title: 'News & Events – SEAL IIT Kharagpur' };
export const revalidate = 30;

async function getNewsData() {
  const [sheetsNews, sheetsEvents] = await Promise.allSettled([
    fetchSheet('News'),
    fetchSheet('Events'),
  ]);
  const news = sheetsNews.status === 'fulfilled' && sheetsNews.value?.length ? sheetsNews.value : NEWS;
  const events = sheetsEvents.status === 'fulfilled' && sheetsEvents.value?.length ? sheetsEvents.value : [];
  return { news, events };
}

export default async function NewsPage() {
  const { news, events } = await getNewsData();

  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="tag mb-4">Updates</div>
        <h1 className="text-5xl sm:text-7xl font-black text-white leading-none">
          News &<br /><span className="gradient-text">Events</span>
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* News */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <span className="font-mono text-xs text-electric/60 uppercase tracking-widest">News</span>
              <div className="flex-1 glow-line" />
            </div>

            {news.length === 0 ? (
              <div className="glass rounded-2xl p-16 text-center">
                <p className="font-mono text-sm text-gray-600">No news yet. Add entries in Data/News.csv.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {news.map((item, i) => {
                  const headline = item.Headline || item.headline;
                  const description = item.Description || item.description;
                  const date = item.Date || item.date;
                  const link = normalizeUrl(item.Link || item.link);
                  return (
                    <div key={i} className="glass rounded-2xl p-7 group hover:bg-white/[0.04] transition-all">
                      {date && (
                        <div className="font-mono text-xs text-electric/60 uppercase tracking-widest mb-3">{date}</div>
                      )}
                      <h3 className="text-white font-bold text-lg leading-snug mb-2">{headline}</h3>
                      {description && (
                        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
                      )}
                      {link && (
                        <a href={link} target="_blank" rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-electric text-sm font-mono hover:opacity-80 transition-opacity">
                          Read more <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Events */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="font-mono text-xs text-electric/60 uppercase tracking-widest">Events</span>
              <div className="flex-1 glow-line" />
            </div>

            {events.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center">
                <p className="font-mono text-xs text-gray-600">No events yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {events.map((ev, i) => {
                  const title = ev.Title || ev.title;
                  const date = ev.Date || ev.date;
                  const description = ev.Description || ev.description;
                  const link = normalizeUrl(ev.Link || ev.link);
                  return (
                    <div key={i} className="glass rounded-xl p-5">
                      {date && (
                        <div className="font-mono text-xs text-electric/50 mb-2">{date}</div>
                      )}
                      <h3 className="text-white text-sm font-semibold leading-snug">{title}</h3>
                      {description && (
                        <p className="text-gray-500 text-xs mt-1.5 leading-relaxed">{description}</p>
                      )}
                      {link && (
                        <a href={link} target="_blank" rel="noopener noreferrer"
                          className="text-electric text-xs font-mono mt-2 inline-flex items-center gap-1 hover:opacity-80">
                          Details <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
