import { resumeData } from '../../data/resumeData.js';
import { SVG_ICONS } from '../svgIcons.js';
import { createSkillTree } from './skillTree.js';
import { createProjectShowcase } from './projectShowcase.js';
import './skillTree.css';
import './projectShowcase.css';

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

export function createResumeAppContent() {
  const person = resumeData.personal;
  const skillIcon = paths => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  const skillGroups = [
    { title: 'Languages', color: '#18c7dc', icon: SVG_ICONS.skills, skills: resumeData.skills.languages },
    { title: 'Backend', color: '#3284f5', icon: SVG_ICONS.terminal, skills: resumeData.skills.backend },
    { title: 'Frontend', color: '#f05b58', icon: skillIcon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-14-2h.01M10 7h.01m3 5-2 2 2 2m4-4 2 2-2 2"/>'), skills: resumeData.skills.frontend },
    { title: 'Databases', color: '#d9df39', icon: skillIcon('<ellipse cx="12" cy="5" rx="7.5" ry="3"/><path d="M4.5 5v14c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>'), skills: resumeData.skills.databases },
    { title: 'Architecture & systems', color: '#a779f5', icon: skillIcon('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="m8 7.5 2.7 7.9m5.3-7.9-2.7 7.9M8.5 6h7"/>'), skills: resumeData.skills.architecture },
    { title: 'Tools & DevOps', color: '#f0a94f', icon: SVG_ICONS.settings, skills: resumeData.skills.toolsAndDevops }
  ];
  const skillNodeLabels = {
    Python: 'PY',
    PHP: 'PHP',
    JavaScript: 'JS',
    TypeScript: 'TS',
    Rust: 'RS',
    SQL: 'SQL',
    Laravel: 'LAR',
    'CodeIgniter 4': 'CI4',
    FastAPI: 'FA',
    'REST APIs': 'API',
    Pydantic: 'PYD',
    SQLAlchemy: 'SA',
    Alembic: 'ALE',
    MVC: 'MVC',
    RBAC: 'RBAC',
    'React.js': 'RE',
    HTML5: 'HTML',
    CSS3: 'CSS',
    Bootstrap: 'BS',
    PostgreSQL: 'PG',
    MySQL: 'MY',
    Neo4j: 'NEO',
    pgvector: 'PGV',
    'Full-Text Search': 'FTS',
    'Change Data Capture (CDC)': 'CDC',
    'Write-Ahead Logging (WAL)': 'WAL',
    Authentication: 'AUTH',
    'Background Workers': 'BG',
    Docker: 'DK',
    Git: 'GIT',
    Postman: 'PM'
  };
  const getSkillNodeLabel = skill => skillNodeLabels[skill] || skill.slice(0, 3).toUpperCase();
  // Match whole words only, so "Git" is not found inside "digital".
  const skillAliases = {
    'React.js': ['React', 'React.js'], HTML5: ['HTML', 'HTML5'], CSS3: ['CSS', 'CSS3'],
    SQL: ['SQL', 'MySQL', 'PostgreSQL'], 'REST APIs': ['REST API', 'REST APIs'],
    'Change Data Capture (CDC)': ['Change Data Capture', 'CDC'],
    'Write-Ahead Logging (WAL)': ['Write-Ahead Logging', 'WAL']
  };
  const createSkillMatcher = skill => {
    const terms = (skillAliases[skill] || [skill]).map(term => term
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/[\s-]+/g, '[\\s-]*'));
    const pattern = new RegExp(`(^|[^a-z0-9])(${terms.join('|')})($|[^a-z0-9])`, 'i');
    return value => pattern.test(String(value));
  };
  const getSkillEvidence = (skill, group) => {
    const matchesSkill = createSkillMatcher(skill);
    const relatedProject = resumeData.projects.find(project =>
      project.tech.some(matchesSkill)
      || [project.overview, ...project.highlights].some(matchesSkill)
    );
    if (relatedProject) {
      return { kind: 'project', projectId: relatedProject.id, label: `PROJECT / ${relatedProject.title}`, description: relatedProject.overview };
    }

    const relatedExperience = resumeData.experience.find(experience =>
      experience.technologies.some(matchesSkill)
      || experience.highlights.some(matchesSkill)
    );
    if (relatedExperience) {
      const highlight = relatedExperience.highlights.find(matchesSkill);
      return {
        kind: 'work',
        label: `EXPERIENCE / ${relatedExperience.company}`,
        description: highlight || `${skill} is listed among the technologies used at ${relatedExperience.company}.`
      };
    }

    return {
      kind: 'listed',
      label: `SKILL AREA / ${group.title}`,
      description: `${skill} is listed in the ${group.title} skills profile.`
    };
  };
  const projectCategories = {
    thesagra: 'DATABASE ENGINEERING',
    stockroom: 'BACKEND SYSTEMS',
    mnemosyne: 'SEARCH & RETRIEVAL',
    'oms-hrms': 'BUSINESS APPLICATIONS'
  };
  const projectDisplayTitles = {
    thesagra: 'THESAGRA',
    stockroom: 'Stockroom',
    mnemosyne: 'Mnemosyne',
    'oms-hrms': 'OMS'
  };
  const container = document.createElement('div');
  container.className = 'career-experience';

  container.innerHTML = `
    <header class="career-nav">
      <a class="career-wordmark" href="#home" aria-label="Return home">ADITYA SHINDE<span> / PROFILE</span></a>
      <a class="career-nav-link" href="#contact" data-portfolio-route="contact">GET IN TOUCH <span>↗</span></a>
    </header>
    <div class="career-scroll">
      <section class="career-opening">
        <div class="career-opening-aside"><span>ENGINEERING<br />PROFILE</span><span>UPDATED<br />DEC 2026</span></div>
        <div class="career-opening-main">
          <p class="career-kicker">ADITYA SHINDE <span>·</span> ${escapeHTML(person.location)}</p>
          <h1>Building for<br /><em>the real world.</em></h1>
          <p class="career-summary">${escapeHTML(person.summary)}</p>
          <a class="career-download" href="/Aditya-Shinde-Resume.pdf" download="Aditya-Shinde-Resume.pdf">Download resume <span>.pdf</span> <b>↓</b></a>
        </div>
      </section>

      <section class="career-section">
        <div class="career-section-heading"><span>01 / EXPERIENCE</span><h2>Where I’ve<br /><em>made a difference.</em></h2></div>
        <div class="career-timeline">
          ${resumeData.experience.map((experience, index) => `
            <article class="career-role">
              <div class="career-role-meta"><span>0${index + 1}</span><span>${escapeHTML(experience.period)}</span></div>
              <div class="career-role-content">
                <div class="career-role-heading">
                  <div><h3>${escapeHTML(experience.role)}</h3><p>${escapeHTML(experience.company)}</p></div>
                  <span class="career-status">${escapeHTML(experience.status)}</span>
                </div>
                <ul>${experience.highlights.map(highlight => `<li>${escapeHTML(highlight)}</li>`).join('')}</ul>
                <div class="career-tech">${experience.technologies.map(technology => `<span>${escapeHTML(technology)}</span>`).join('')}</div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="career-education">
        <div><span class="career-section-label">02 / EDUCATION</span><h2>Education<br /><em>& foundations.</em></h2></div>
        <div class="career-education-detail">
          <span>${escapeHTML(person.university)} · ${escapeHTML(person.educationPeriod)}</span>
          <h3>${escapeHTML(person.degree)}</h3>
          <p>CGPA <b>${escapeHTML(person.cgpa)}</b></p>
        </div>
      </section>
      <div data-skill-tree></div>
      <div data-project-showcase></div>
      <footer class="career-footer"><span>GOOD WORK IS A TEAM SPORT.</span><a href="#work" data-portfolio-route="projects">VIEW SELECTED PROJECTS ↗</a></footer>
    </div>
  `;

  const showcase = createProjectShowcase({
    projects: resumeData.projects,
    categories: projectCategories,
    titles: projectDisplayTitles
  });
  const skillTree = createSkillTree({
    groups: skillGroups,
    getLabel: getSkillNodeLabel,
    getEvidence: getSkillEvidence,
    onViewProject: showcase.reveal
  });
  const skillLock = document.createElement('div');
  skillLock.className = 'st-lock';
  skillLock.append(skillTree);
  container.querySelector('[data-skill-tree]').replaceWith(skillLock);
  container.querySelector('[data-project-showcase]').replaceWith(showcase.element);

  const careerScroll = container.querySelector('.career-scroll');
  const syncSkillPin = () => {
    const scrollTop = careerScroll.getBoundingClientRect().top;
    const lockBounds = skillLock.getBoundingClientRect();
    const treeBounds = skillTree.getBoundingClientRect();
    const pinned = skillLock.classList.contains('is-locked')
      && lockBounds.top < scrollTop
      && lockBounds.bottom > treeBounds.bottom - 1
      && Math.abs(treeBounds.top - scrollTop) < 1;

    skillLock.classList.toggle('is-pinned', pinned);

    const windowElement = container.closest('.os-window');
    const desktop = windowElement?.parentElement;
    if (windowElement?.classList.contains('active-window') && desktop?.id === 'os-desktop') {
      desktop.classList.toggle('skills-experience-active', pinned);
    }
  };
  const syncSkillViewport = () => {
    skillLock.style.setProperty('--st-screen-height', `${careerScroll.clientHeight}px`);
    const locked = careerScroll.clientWidth >= 761 && careerScroll.clientHeight >= 480;
    skillLock.classList.toggle('is-locked', locked);
    skillTree.classList.toggle('is-locked', locked);
    skillTree.classList.toggle('is-roomy', locked && careerScroll.clientHeight >= 650);
    syncSkillPin();
  };
  careerScroll.addEventListener('scroll', syncSkillPin, { passive: true });
  syncSkillViewport();
  new ResizeObserver(syncSkillViewport).observe(careerScroll);

  return container;
}
