'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { createClient } from '../utils/supabase/client';

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#Group', label: 'Units' },
  { href: '#contact', label: 'Contact' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const supabase = useMemo(() => createClient(), []);

  const adminEmail = (
    process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'ayokunleshittu@gmail.com'
  ).toLowerCase();

  useEffect(() => {
    const checkAdmin = async () => {
      const { data } = await supabase.auth.getSession();
      const email = data?.session?.user?.email?.toLowerCase() || '';
      setIsAdmin(email === adminEmail);
    };

    checkAdmin();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const email = session?.user?.email?.toLowerCase() || '';
      setIsAdmin(email === adminEmail);
    });

    return () => subscription.unsubscribe();
  }, [supabase, adminEmail]);

  return (
    <header className="fixed inset-x-0 top-0 z-[1000] border-b border-white/10 bg-[#071026]/85 shadow-lg shadow-black/10 backdrop-blur-xl">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="#hero"
          aria-label="CSSF FUNAAB home"
          onClick={() => setIsOpen(false)}
          className="group flex items-center gap-3"
        >
          <Image
            className="h-11 w-11 rounded-full object-cover ring-1 ring-white/30 transition group-hover:ring-blue-300 sm:h-12 sm:w-12"
            src="/img/CSSF-FUNAAB-LOGO.jpg"
            alt="CSSF FUNAAB Logo"
            width={50}
            height={50}
            priority
          />
          <span className="text-base font-bold tracking-[0.12em] text-white sm:text-lg">
            CSSF FUNAAB
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              {label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin-portal"
              className="ml-2 rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-100 transition hover:bg-blue-400/20"
            >
              Admin Panel
            </Link>
          )}
        </nav>

        <button
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-100 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 md:hidden"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full flex flex-col gap-1 border-t border-white/10 bg-[#071026]/95 px-4 py-3 shadow-2xl backdrop-blur-xl md:hidden"
        >
          {links.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setIsOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              {label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin-portal"
              onClick={() => setIsOpen(false)}
              className="mt-1 rounded-xl border border-blue-300/20 bg-blue-400/10 px-4 py-3 text-sm font-semibold text-blue-100 transition hover:bg-blue-400/20"
            >
              Admin Panel
            </Link>
          )}
        </nav>
      )}
    </header>
  );
};

export default Header;
