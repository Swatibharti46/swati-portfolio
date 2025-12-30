
import React from 'react';
import Section from './Section';
import type { Contact as ContactType, SocialLink } from '../types';
import { GithubIcon, LinkedinIcon } from './Icons';

interface ContactProps {
  contact: ContactType;
  socials: SocialLink[];
}

const Contact: React.FC<ContactProps> = ({ contact, socials }) => {
  return (
    <Section id="contact" title="Get In Touch">
      <div className="text-center">
        <p className="text-lg text-slate-400 mb-4">
          My inbox is always open. Whether you have a question or just want to say hi, I’ll try my best to get back to you!
        </p>
        <a 
          href={`mailto:${contact.email}`}
          className="inline-block rounded-md bg-teal-400/10 px-4 py-2 text-teal-300 font-medium hover:bg-teal-400/20 transition-colors"
        >
          Say Hello
        </a>
        <div className="mt-6">
          <p className="text-slate-400">{contact.email}</p>
          <p className="text-slate-400">{contact.phone}</p>
        </div>
         <ul className="flex items-center justify-center mt-6" aria-label="Social media">
          {socials.map((social) => (
            <li key={social.name} className="mx-3 shrink-0">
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
      </div>
    </Section>
  );
};

export default Contact;
