
import React from 'react';
import Section from './Section';

interface AboutProps {
  about: string;
}

const About: React.FC<AboutProps> = ({ about }) => {
  return (
    <Section id="about" title="About">
      <p className="leading-relaxed text-slate-400">
        {about}
      </p>
    </Section>
  );
};

export default About;
