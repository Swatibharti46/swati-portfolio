
import React, { useState, useEffect, useRef } from 'react';
import type { NavLink, SocialLink } from '../types';
import { GithubIcon, LinkedinIcon } from './Icons';

interface HeaderProps {
  name: string;
  title: string;
  navLinks: NavLink[];
  socials: SocialLink[];
}

const Header: React.FC<HeaderProps> = ({ name, title, navLinks, socials }) => {
  const [activeLink, setActiveLink] = useState('about');
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observer.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    }, { rootMargin: '-30% 0px -70% 0px' });

    const sections = document.querySelectorAll('#content section');
    sections.forEach(section => {
      if (observer.current) {
        observer.current.observe(section);
      }
    });

    return () => {
      sections.forEach(section => {
        if (observer.current) {
          observer.current.unobserve(section);
        }
      });
    };
  }, []);

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          <a href="/">{name}</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          {title}
        </h2>
        <p className="mt-4 max-w-xs leading-normal text-slate-400">
          I build accessible, inclusive products and digital experiences for the web.
        </p>

        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-16 w-max">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a className={`nav-link group flex items-center py-3 ${activeLink === link.href.substring(1) ? 'active' : ''}`} href={link.href}>
                  <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"></span>
                  <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">
                    {link.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
        {socials.map((social) => (
          <li key={social.name} className="mr-5 shrink-0">
            <a
              className="block hover:text-slate-200"
              href={social.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${social.name} (opens in a new tab)`}
              title={social.name}
            >
              <span className="sr-only">{social.name}</span>
              {social.name === 'GitHub' && <GithubIcon />}
              {social.name === 'LinkedIn' && <LinkedinIcon />}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default Header;
