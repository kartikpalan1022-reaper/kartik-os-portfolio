import { profile, education, resume, projects } from '../data/portfolio';

export function buildResumeText() {
  const line = '='.repeat(64);
  const dashes = '-'.repeat(64);

  const projectLines = projects
    .filter((project) => project.priority <= 3)
    .map(
      (project) =>
        `${project.name} — ${project.tagline} | ${project.period}\n` +
        `  ${project.stack.join(', ')}\n` +
        (project.demo ? `  Live Demo: ${project.demo}\n` : '') +
        project.features.map((feature) => `  - ${feature}`).join('\n')
    )
    .join('\n\n');

  const otherProjects = projects
    .filter((project) => project.priority > 3)
    .map((project) => `  - ${project.name} — ${project.tagline}`)
    .join('\n');

  return `${line}
${profile.name.toUpperCase()}
${profile.location} | ${profile.phone} | ${profile.email}
LinkedIn: ${profile.linkedin.replace('https://www.', '')} | GitHub: ${profile.github.replace('https://', '')}
Portfolio: ${profile.portfolio.replace('https://', '')}
${line}

SUMMARY
${resume.summary}

TECHNICAL SKILLS
${resume.skills.map((item) => `  ${item}`).join('\n')}

PROJECTS
${projectLines}

MORE PROJECTS
${otherProjects}

ACHIEVEMENTS
${resume.achievements.map((item) => `  - ${item}`).join('\n')}

EDUCATION
${resume.education}
${education.map((item) => `  - ${item.degree}, ${item.school} (${item.period})`).join('\n')}

${dashes}
Generated from ${profile.name}'s interactive portfolio.
`;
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
