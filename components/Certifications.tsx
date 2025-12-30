
import React from 'react';
import Section from './Section';
import type { Certification } from '../types';

interface CertificationsProps {
  certifications: Certification[];
}

const Certifications: React.FC<CertificationsProps> = ({ certifications }) => {
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certifications.map((cert, index) => (
          <div key={index} className="rounded-lg bg-slate-800/50 p-4 transition-transform hover:scale-105">
            <h3 className="font-medium text-slate-200">{cert.name}</h3>
            <p className="text-sm text-teal-300">{cert.issuer}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Certifications;
