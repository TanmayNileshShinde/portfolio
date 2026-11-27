export * from './portfolioData';

import { personalInfo, techStackCategories, projectsList, education, telemetryData } from './portfolioData';

export const stats = [
  { value: `${projectsList.length}`, label: 'Shipped systems across web & telemetry' },
  { value: '8', label: 'Interactive canvas games in React Nexus' },
  { value: `${telemetryData.github.yearCommits}`, label: 'Annual GitHub contributions' },
  { value: '2029', label: 'BTech Computer Engineering graduation' },
];

export const skillsCategories = techStackCategories.map((cat) => ({
  category: cat.title,
  icon: 'terminal',
  skills: cat.groups.flatMap((g) => g.skills),
}));

export const projects = projectsList;
export { personalInfo, education };
