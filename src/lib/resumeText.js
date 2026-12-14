import { profile } from '../data/portfolio';
import { resumeDoc } from '../data/resumeDoc';

export function buildResumeText() {
  const lines = [
    resumeDoc.name,
    `${resumeDoc.location} | ${resumeDoc.phone} | ${resumeDoc.email}`,
    `LinkedIn: ${resumeDoc.linkedin} | GitHub: ${resumeDoc.github} | Portfolio: ${resumeDoc.portfolio}`,
    '',
    'PROFESSIONAL SUMMARY',
    resumeDoc.summary,
    '',
    'TECHNICAL SKILLS',
    ...resumeDoc.skills.map(([label, list]) => `${label}: ${list}`),
    '',
    'PROJECTS',
  ];

  for (const project of resumeDoc.projects) {
    lines.push(
      '',
      `${project.name} | ${project.period}`,
      `${project.stack} | Live Demo: ${project.demo}`,
      ...project.bullets.map((bullet) => `● ${bullet}`)
    );
  }

  lines.push(
    '',
    'ACHIEVEMENTS',
    ...resumeDoc.achievements.map((item) => `● ${item}`),
    '',
    'EDUCATION',
    resumeDoc.education.school,
    resumeDoc.education.degree,
    resumeDoc.education.coursework
  );

  return lines.join('\n') + '\n';
}

export function downloadResume() {
  const text = buildResumeText();
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${profile.name.replace(/\s+/g, '-')}-Resume.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}
