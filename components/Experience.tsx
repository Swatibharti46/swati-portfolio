
import React from 'react';
import Section from './Section';
import type { Experience } from '../types';
import { ArrowUpRightIcon } from './Icons';

interface ExperienceProps {
  experiences: Experience[];
}

const ExperienceItem: React.FC<{ item: Experience }> = ({ item }) => (
  <li className="mb-12">
    <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
      <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2" aria-label={item.period}>
        {item.period}
      </header>
      <div className="z-10 sm:col-span-6">
        <h3 className="font-medium leading-snug text-slate-200">
          <div>
            <span className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base">
              <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
              <span>{item.role} · {item.company}</span>
            </span>
          </div>
        </h3>
        <ul className="mt-2 list-disc pl-5 text-sm leading-normal text-slate-400">
          {item.description.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
        <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
          {item.stack.map(tech => (
            <li key={tech} className="mr-1.5 mt-2">
              <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                {tech}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </li>
);


const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  return (
    <Section id="experience" title="Experience">
      <ol className="group/list">
        {experiences.map((exp, index) => (
          <ExperienceItem key={index} item={exp} />
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
