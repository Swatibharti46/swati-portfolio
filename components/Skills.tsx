
import React from 'react';
import Section from './Section';
import type { Skills as SkillsType } from '../types';

interface SkillsProps {
  skills: SkillsType;
  coursework: string[];
}

const SkillCategory: React.FC<{ title: string, items: string[] }> = ({ title, items }) => (
  <div className="mb-6">
    <h3 className="font-semibold text-slate-200 mb-2">{title}</h3>
    <div className="flex flex-wrap">
      {items.map(skill => (
        <span key={skill} className="mr-2 mb-2 rounded-full bg-slate-800 px-3 py-1 text-sm font-medium text-slate-300 transition hover:bg-slate-700 hover:scale-105 cursor-default">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills: React.FC<SkillsProps> = ({ skills, coursework }) => {
  return (
    <Section id="skills" title="Skills & Coursework">
      <div className="rounded-lg bg-slate-800/50 p-6 shadow-inner">
        <SkillCategory title="Frontend" items={skills.frontend} />
        <SkillCategory title="Backend" items={skills.backend} />
        <SkillCategory title="Tools & Methodologies" items={skills.tools} />

        <div>
          <h3 className="font-semibold text-slate-200 mb-2 mt-8">Relevant Coursework</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            {coursework.join(' · ')}
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Skills;
