'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import SealLogo from './SealLogo';

const NAV = [
  { href: '/',              label: 'Home' },
  { href: '/people',        label: 'People' },
  { href: '/publications',  label: 'Publications' },
  { href: '/projects',      label: 'Projects' },
  { href: '/tools',         label: 'Tools' },
  { href: '/collaborators', label: 'Collaborators' },
  { href: '/news',          label: 'News' },
  { href: '/contact',       label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === '/';
  const backed = !isHome || scrolled || open;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: backed ? 'color-mix(in srgb, var(--bg) 96%, transparent)' : 'color-mix(in srgb, var(--bg) 68%, transparent)',
        borderBottom: backed ? '1px solid var(--border)' : '1px solid transparent',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-8">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative" style={{ color: 'var(--electric)' }}>
              <SealLogo size={36} />
            </div>
            <div className="leading-tight">
              <div className="font-black text-sm tracking-wider" style={{ color: 'var(--text)' }}>
                SEAL
              </div>
              <div className="font-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: 'var(--electric)', opacity: 0.55 }}>
                IIT · KGP
              </div>
            </div>
          </Link>

          {/* ── Desktop links ── */}
          <div className="hidden lg:flex items-center gap-0.5 flex-1">
            {NAV.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className="relative px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-150"
                  style={{
                    color: active ? 'var(--electric)' : 'var(--text-2)',
                    background: active ? 'var(--electric-3)' : 'transparent',
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'var(--text)'; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'var(--text-2)'; }}
                >
                  {active && (
                    <span
                      className="absolute bottom-0 left-3 right-3 h-px rounded-full"
                      style={{ background: 'var(--electric)', boxShadow: '0 0 6px var(--electric)' }}
                    />
                  )}
                  {label}
                </Link>
              );
            })}
          </div>

          {/* ── Right side ── */}
          <div className="ml-auto flex items-center gap-3">
            <a
              href="https://cse.iitkgp.ac.in/resgrp/seal/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border transition-all duration-150"
              style={{ color: 'var(--text-3)', borderColor: 'var(--border-2)' }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--electric)';
                e.currentTarget.style.borderColor = 'var(--electric)';
                e.currentTarget.style.background = 'var(--electric-3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'var(--text-3)';
                e.currentTarget.style.borderColor = 'var(--border-2)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--emerald)' }} />
              Legacy
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-lg transition-colors"
              style={{ color: 'var(--text-2)' }}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {open && (
        <div
          className="lg:hidden border-t px-4 py-4 space-y-1"
          style={{ background: 'var(--bg-2)', borderColor: 'var(--border)' }}
        >
          {NAV.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={{
                  color: active ? 'var(--electric)' : 'var(--text-2)',
                  background: active ? 'var(--electric-3)' : 'transparent',
                  border: active ? '1px solid var(--electric-2)' : '1px solid transparent',
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
