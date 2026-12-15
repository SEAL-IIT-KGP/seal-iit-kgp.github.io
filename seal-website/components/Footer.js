import Link from 'next/link';
import { Mail, MapPin, ExternalLink } from 'lucide-react';
import SealLogo from './SealLogo';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5" style={{ color: 'var(--electric)' }}>
              <SealLogo size={40} />
              <div>
                <div className="font-black text-sm" style={{ color: 'var(--text)' }}>SEAL</div>
                <div className="font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: 'var(--electric)', opacity: 0.55 }}>
                  Secured Embedded Architecture Laboratory
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'var(--text-2)' }}>
              Advancing hardware security through fundamental research in cryptographic
              hardware, side-channel analysis, PUFs, and hardware trojans.
            </p>
          </div>

          {/* Nav */}
          <div>
            <div className="mono-label mb-5">Navigate</div>
            <ul className="space-y-2.5">
              {[
                { href: '/people',        label: 'People' },
                { href: '/publications',  label: 'Publications' },
                { href: '/projects',      label: 'Projects' },
                { href: '/tools',         label: 'Tools' },
                { href: '/collaborators', label: 'Collaborators' },
                { href: '/news',          label: 'News' },
                { href: '/contact',       label: 'Contact' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm transition-colors hover-electric"
                    style={{ color: 'var(--text-3)' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="mono-label mb-5">Contact</div>
            <div className="space-y-3 text-sm" style={{ color: 'var(--text-2)' }}>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--electric)', opacity: 0.6 }} />
                <span>CSE Dept, IIT Kharagpur<br />West Bengal 721302, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" style={{ color: 'var(--electric)', opacity: 0.6 }} />
                <a href="mailto:debdeep@cse.iitkgp.ac.in"
                  className="transition-colors hover:underline"
                  style={{ color: 'var(--text-2)' }}>
                  debdeep@cse.iitkgp.ac.in
                </a>
              </div>
              <div className="flex gap-3 pt-1">
                {[
                  { href: 'http://www.iitkgp.ac.in', label: 'IIT KGP' },
                  { href: 'http://cse.iitkgp.ac.in', label: 'CSE Dept' },
                  { href: 'https://github.com/SEAL-IIT-KGP', label: 'GitHub' },
                ].map(({ href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-mono transition-colors hover-electric"
                    style={{ color: 'var(--text-3)' }}>
                    {label} <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="glow-line mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-mono text-xs" style={{ color: 'var(--text-3)' }}>
            © {new Date().getFullYear()} SEAL · IIT Kharagpur · All rights reserved
          </p>
          <p className="font-mono text-xs" style={{ color: 'var(--text-3)' }}>
            Department of Computer Science & Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
