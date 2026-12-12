import { resumeData } from '../../data/resumeData.js';
import { SVG_ICONS } from '../svgIcons.js';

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
  const normalizeSkillSearch = value => String(value).toLowerCase().replace(/[^a-z0-9]/g, '');
  const getSkillEvidence = (skill, group) => {
    const skillAliases = { 'React.js': 'react', HTML5: 'html', CSS3: 'css' };
    const searchTerm = skillAliases[skill] || normalizeSkillSearch(skill);
    const matchesSkill = value => normalizeSkillSearch(value).includes(searchTerm);
    const relatedProject = resumeData.projects.find(project =>
      project.tech.some(matchesSkill)
      || [project.overview, ...project.highlights].some(matchesSkill)
    );
    if (relatedProject) {
      return { label: `PROJECT / ${relatedProject.title}`, description: relatedProject.overview };
    }

    const relatedExperience = resumeData.experience.find(experience =>
      experience.technologies.some(matchesSkill)
      || experience.highlights.some(matchesSkill)
    );
    if (relatedExperience) {
      const highlight = relatedExperience.highlights.find(matchesSkill);
      return {
        label: `EXPERIENCE / ${relatedExperience.company}`,
        description: highlight || `${skill} is listed among the technologies used at ${relatedExperience.company}.`
      };
    }

    return {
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
  const totalSkills = skillGroups.reduce((total, group) => total + group.skills.length, 0);
  const skillTreeCenter = { x: 500, y: 320 };
  const skillTreeSize = { width: 1000, height: 640 };
  const getSkillSectionPosition = groupIndex => {
    const angle = (-90 + groupIndex * 60) * Math.PI / 180;
    return {
      x: skillTreeCenter.x + Math.cos(angle) * 94,
      y: skillTreeCenter.y + Math.sin(angle) * 100
    };
  };
  const getSkillNodePosition = (groupIndex, skillIndex) => {
    const level = Math.floor(Math.log2(skillIndex + 1));
    const branchPath = (skillIndex + 1).toString(2).slice(1);
    let levelOffset = 0;
    for (let depth = 0; depth < branchPath.length; depth += 1) {
      const branchStep = Math.max(30, 170 / 2 ** (depth + 1));
      levelOffset += (branchPath[depth] === '1' ? 1 : -1) * branchStep;
    }
    const angle = (-90 + groupIndex * 60) * Math.PI / 180;
    const radiusX = 220 + level * 80;
    const radiusY = 200 + level * 40;
    const tangentX = -Math.sin(angle);
    const tangentY = Math.cos(angle);
    return {
      x: skillTreeCenter.x + Math.cos(angle) * radiusX + tangentX * levelOffset,
      y: skillTreeCenter.y + Math.sin(angle) * radiusY + tangentY * levelOffset * 0.5
    };
  };
  const createSkillGroupButtons = activeGroupIndex => skillGroups.map((group, groupIndex) => `
    <button class="career-skill-discipline-button${groupIndex === activeGroupIndex ? ' is-selected' : ''}" type="button" data-select-skill-group="${groupIndex}" aria-pressed="${groupIndex === activeGroupIndex}" aria-label="${escapeHTML(group.title)}, ${group.skills.length} skills" style="--skill-color:${group.color}">
      <i aria-hidden="true"></i>
      <span>${escapeHTML(group.title)}</span>
      <small>${group.skills.length}</small>
    </button>
  `).join('');
  const createSkillTreeLink = (groupIndex, skillIndex, start, end) => `<path class="career-skill-tree-link" data-skill-group="${groupIndex}" data-skill-link="${skillIndex}" d="M${start.x.toFixed(1)} ${start.y.toFixed(1)} L${end.x.toFixed(1)} ${end.y.toFixed(1)}" />`;
  const createSkillTreeLines = (activeGroupIndex, isExpanded) => skillGroups.map((group, groupIndex) => {
    const sectionPosition = getSkillSectionPosition(groupIndex);
    const ringExit = {
      x: skillTreeCenter.x + (sectionPosition.x - skillTreeCenter.x) * 0.68,
      y: skillTreeCenter.y + (sectionPosition.y - skillTreeCenter.y) * 0.68
    };
    const links = [createSkillTreeLink(groupIndex, -1, ringExit, sectionPosition)];
    if (groupIndex === activeGroupIndex && isExpanded) {
      links.push(...group.skills.map((_, skillIndex) => {
        const parentPosition = skillIndex === 0
          ? sectionPosition
          : getSkillNodePosition(groupIndex, Math.floor((skillIndex - 1) / 2));
        return createSkillTreeLink(groupIndex, skillIndex, parentPosition, getSkillNodePosition(groupIndex, skillIndex));
      }));
    }

    return `<g class="career-skill-tree-cluster${groupIndex === activeGroupIndex ? ' is-active-group' : ''}" data-skill-cluster="${groupIndex}" style="--skill-color:${group.color}">${links.join('')}</g>`;
  }).join('');
  const createSkillTreeNodes = (activeGroupIndex, selectedSkillIndex, isExpanded) => {
    const sectionNodes = skillGroups.map((group, groupIndex) => {
      const sectionPosition = getSkillSectionPosition(groupIndex);
      const isActiveGroup = groupIndex === activeGroupIndex;
      return `
        <button class="career-skill-section-node${isActiveGroup ? ' is-active-group' : ''}" type="button" data-select-skill-group="${groupIndex}" aria-expanded="${isActiveGroup && isExpanded}" aria-label="${isActiveGroup && isExpanded ? 'Collapse' : 'Expand'} ${escapeHTML(group.title)} section, ${group.skills.length} skills" title="${escapeHTML(group.title)}" style="--skill-color:${group.color};--node-left:${(sectionPosition.x / skillTreeSize.width * 100).toFixed(2)}%;--node-top:${(sectionPosition.y / skillTreeSize.height * 100).toFixed(2)}%">
          <span aria-hidden="true">${group.icon}</span>
          <small aria-hidden="true">${group.skills.length}</small>
        </button>
      `;
    }).join('');
    const activeGroup = skillGroups[activeGroupIndex];
    const skillNodes = isExpanded
      ? activeGroup.skills.map((skill, skillIndex) => {
        const position = getSkillNodePosition(activeGroupIndex, skillIndex);
        const selected = skillIndex === selectedSkillIndex;
        return `
          <button class="career-skill-tree-node is-active-group${selected ? ' is-selected' : ''}" type="button" data-skill-group="${activeGroupIndex}" data-select-network-skill="${skillIndex}" aria-pressed="${selected}" aria-label="${escapeHTML(skill)}, skill ${skillIndex + 1} of ${activeGroup.skills.length} in ${escapeHTML(activeGroup.title)}" title="${escapeHTML(skill)}" style="--skill-color:${activeGroup.color};--node-left:${(position.x / skillTreeSize.width * 100).toFixed(2)}%;--node-top:${(position.y / skillTreeSize.height * 100).toFixed(2)}%">
            <span aria-hidden="true">${escapeHTML(getSkillNodeLabel(skill))}</span>
            <span class="career-skill-node-full-label" aria-hidden="true">${escapeHTML(skill)}</span>
          </button>
        `;
      }).join('')
      : '';

    return `${sectionNodes}<div class="career-skill-expanded-nodes">${skillNodes}</div>`;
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
      <section class="career-skills" aria-labelledby="career-skills-title">
        <div class="career-skills-heading">
          <span>03 / SKILL TREE</span>
          <div>
            <h2 id="career-skills-title">Skills in<br /><em>context.</em></h2>
            <p>Explore the tools and systems connected to my work.</p>
          </div>
        </div>
        <div class="career-skill-map">
          <div class="career-skill-map-header">
            <div>
              <span>Skill network</span>
              <p>Choose a discipline or select a node.</p>
            </div>
            <span class="career-skill-map-total">${skillGroups.length} areas <i>·</i> ${totalSkills} skills</span>
          </div>
          <div class="career-skill-console">
            <nav class="career-skill-rail" aria-label="Skill disciplines">
              <div class="career-skill-rail-heading"><span>Areas</span><strong>${skillGroups.length}</strong></div>
              ${createSkillGroupButtons(0)}
            </nav>
            <section class="career-skill-playfield" id="career-skill-network" role="group" aria-label="Interactive skill tree">
              <header class="career-skill-playfield-header">
                <h3 id="career-skill-network-category">${escapeHTML(skillGroups[0].title)}</h3>
                <span id="career-skill-group-count">${skillGroups[0].skills.length} skills</span>
              </header>
              <div class="career-skill-stage" id="career-skill-stage" style="--skill-color:${skillGroups[0].color}">
                <svg class="career-skill-atmosphere" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <g fill="#171e28" opacity=".76">
                    <path d="M12 12h78v42H12zM103 10h34v66h-34zM150 14h86v38h-86zM252 17h59v49h-59zM326 12h63v58h-63zM612 15h79v43h-79zM706 10h44v66h-44zM766 15h76v41h-76zM858 12h127v49H858z"/>
                    <path d="M8 104h63v58H8zM84 101h105v42H84zM20 177h51v74H20zM84 156h96v82H84zM812 103h96v48h-96zM923 107h69v69h-69zM825 166h61v81h-61zM901 190h87v49h-87z"/>
                    <path d="M12 382h72v55H12zM98 373h92v76H98zM18 453h48v77H18zM80 462h109v45H80zM811 374h84v57h-84zM911 365h76v82h-76zM820 446h63v71h-63zM899 462h89v44h-89z"/>
                    <path d="M10 545h112v47H10zM136 535h53v83h-53zM18 602h69v28H18zM97 586h91v42H97zM811 539h78v51h-78zM903 531h83v72h-83zM820 600h66v30h-66zM899 613h87v17h-87z"/>
                  </g>
                  <g fill="#303a47" opacity=".28">
                    <path d="M20 20h18v5H20zM111 19h8v8h-8zM160 21h23v5h-23zM264 24h17v6h-17zM338 20h24v5h-24zM622 23h21v5h-21zM716 19h9v9h-9zM778 21h20v5h-20zM870 19h31v5h-31z"/>
                    <path d="M17 114h14v6H17zM94 111h24v5H94zM29 189h7v10h-7zM94 168h22v5H94zM823 113h22v5h-22zM933 117h9v9h-9zM836 176h11v6h-11zM911 200h24v5h-24z"/>
                    <path d="M21 392h20v6H21zM107 383h27v5h-27zM27 464h8v8h-8zM89 472h24v5H89zM820 384h21v6h-21zM920 375h9v10h-9zM829 456h15v6h-15zM908 472h25v5h-25z"/>
                    <path d="M20 555h31v5H20zM145 545h9v9h-9zM27 612h18v5H27zM106 596h23v5h-23zM820 549h20v5h-20zM912 541h10v10h-10zM829 610h19v5h-19zM908 619h22v5h-22z"/>
                  </g>
                </svg>
                <svg class="career-skill-stage-lines" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <g id="career-skill-network-edges">${createSkillTreeLines(0, true)}</g>
                </svg>
                <div class="career-skill-stage-center">
                  <strong id="career-skill-network-core-title">SKILLS</strong>
                  <small id="career-skill-network-count">${totalSkills} skills</small>
                </div>
                <div class="career-skill-stage-nodes" id="career-skill-network-nodes" role="group" aria-label="${escapeHTML(skillGroups[0].title)} section expanded">
                  ${createSkillTreeNodes(0, 0, true)}
                </div>
              </div>
              <div class="career-skill-stage-footer">
                <span><i aria-hidden="true"></i><span id="career-skill-map-status" aria-live="polite">Choose a skill to see its name.</span></span>
                <span>Arrow keys move between skills</span>
              </div>
            </section>
            <aside class="career-skill-inspector" aria-label="Skill details">
              <div class="career-skill-inspector-glyph" id="career-skill-inspector-glyph" aria-hidden="true" style="--skill-color:${skillGroups[0].color}">${skillGroups[0].icon}</div>
              <div class="career-skill-inspector-copy">
                <span class="career-skill-inspector-category" id="career-skill-inspector-category">${escapeHTML(skillGroups[0].title)}</span>
                <h3 id="career-skill-inspector-title" aria-live="polite">Choose a skill</h3>
                <span class="career-skill-inspector-context-label" id="career-skill-inspector-context-label">SKILL DETAILS</span>
                <p class="career-skill-inspector-context" id="career-skill-inspector-context">Select a node to see its context in the resume.</p>
              </div>
              <dl class="career-skill-inspector-meta">
                <div><dt>Position</dt><dd id="career-skill-inspector-index">— of ${skillGroups[0].skills.length}</dd></div>
              </dl>
            </aside>
          </div>
        </div>
      </section>
      <section class="career-projects">
        <div class="career-projects-heading">
          <span>04 / SELECTED WORK</span>
          <h2>Recent <em>work.</em></h2>
          <p>Independent projects in systems, data and applications.</p>
        </div>
        <div class="career-project-list">
          ${resumeData.projects.map((project, index) => `
            <article class="career-project-row" data-career-project-row data-project-id="${escapeHTML(project.id)}" tabindex="0" aria-label="Project: ${escapeHTML(project.title)}">
              <h3>${escapeHTML(projectDisplayTitles[project.id] || project.title)}</h3>
              <span class="career-project-category">${escapeHTML(projectCategories[project.id] || 'SOFTWARE ENGINEERING')}</span>
              <div class="career-project-preview">
                <div class="career-project-preview-art" aria-hidden="true">
                  <span>CASE STUDY · 0${index + 1}</span>
                  <svg viewBox="0 0 240 110" focusable="false">
                    <path d="M12 82 54 62 91 70 132 34 174 47 225 15" />
                    <circle cx="54" cy="62" r="3" /><circle cx="132" cy="34" r="3" />
                    <circle cx="225" cy="15" r="3" />
                  </svg>
                </div>
                <div class="career-project-preview-copy">
                  <h3>${escapeHTML(project.title)}</h3>
                  <p>${escapeHTML(project.overview)}</p>
                  <div class="career-project-preview-tech">${project.tech.map(technology => `<span>${escapeHTML(technology)}</span>`).join('')}</div>
                  <div class="career-project-links">
                    ${project.github ? `<a href="${escapeHTML(project.github)}" target="_blank" rel="noreferrer">SOURCE ↗</a>` : ''}
                    ${project.liveUrl ? `<a href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noreferrer">LIVE ↗</a>` : ''}
                  </div>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>
      <footer class="career-footer"><span>GOOD WORK IS A TEAM SPORT.</span><a href="#work" data-portfolio-route="projects">VIEW SELECTED PROJECTS ↗</a></footer>
    </div>
  `;

  const skillGroupNavigation = container.querySelector('.career-skill-rail');
  const skillNetworkEdges = container.querySelector('#career-skill-network-edges');
  const skillNetworkNodes = container.querySelector('#career-skill-network-nodes');
  const skillNetwork = container.querySelector('#career-skill-network');
  const skillNetworkStage = container.querySelector('#career-skill-stage');
  const skillNetworkStatus = container.querySelector('#career-skill-map-status');
  let activeSkillGroupIndex = 0;
  let isSkillSectionExpanded = true;

  const updateNetworkSelection = (groupIndex = activeSkillGroupIndex, skillIndex = -1) => {
    const group = skillGroups[groupIndex];
    if (!group || !Number.isInteger(skillIndex) || skillIndex < -1 || skillIndex >= group.skills.length) return;

    const groupChanged = groupIndex !== activeSkillGroupIndex;
    const expanded = skillIndex >= 0;
    activeSkillGroupIndex = groupIndex;
    const sectionChanged = groupChanged || expanded !== isSkillSectionExpanded;
    isSkillSectionExpanded = expanded;
    const skillNetworkGroupButtons = skillGroupNavigation.querySelectorAll('[data-select-skill-group]');
    skillNetworkGroupButtons.forEach(button => {
      const selected = Number(button.dataset.selectSkillGroup) === groupIndex;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });

    if (sectionChanged) {
      skillNetworkEdges.innerHTML = createSkillTreeLines(groupIndex, expanded);
      skillNetworkNodes.innerHTML = createSkillTreeNodes(groupIndex, skillIndex, expanded);
      skillNetworkNodes.setAttribute('aria-label', `${group.title} section ${expanded ? 'expanded' : 'collapsed'}`);
    } else {
      skillNetworkNodes.querySelectorAll('[data-select-network-skill]').forEach(node => {
        const selected = Number(node.dataset.selectNetworkSkill) === skillIndex;
        node.classList.toggle('is-selected', selected);
        node.setAttribute('aria-pressed', String(selected));
      });
    }

    skillNetworkNodes.querySelectorAll('.career-skill-section-node').forEach(button => {
      const sectionGroupIndex = Number(button.dataset.selectSkillGroup);
      const activeSection = sectionGroupIndex === groupIndex;
      const sectionGroup = skillGroups[sectionGroupIndex];
      button.classList.toggle('is-active-group', activeSection);
      button.setAttribute('aria-expanded', String(activeSection && expanded));
      button.setAttribute('aria-label', `${activeSection && expanded ? 'Collapse' : 'Expand'} ${sectionGroup.title} section, ${sectionGroup.skills.length} skills`);
    });
    skillNetworkEdges.querySelectorAll('.career-skill-tree-cluster').forEach(cluster => {
      cluster.classList.toggle('is-active-group', Number(cluster.dataset.skillCluster) === groupIndex);
    });
    skillNetworkEdges.querySelectorAll('[data-skill-link]').forEach(link => {
      const selected = Number(link.dataset.skillGroup) === groupIndex
        && Number(link.dataset.skillLink) === skillIndex;
      link.classList.toggle('is-selected', selected);
    });

    skillNetworkStage.style.setProperty('--skill-color', group.color);
    skillNetworkStage.style.setProperty('--active-angle', `${-90 + groupIndex * 60}deg`);
    skillNetwork.classList.toggle('has-selected-node', skillIndex >= 0);
    skillNetwork.classList.toggle('is-section-collapsed', !expanded);
    const groupCount = String(group.skills.length);
    container.querySelector('#career-skill-network-category').textContent = group.title;
    container.querySelector('#career-skill-group-count').textContent = `${groupCount} skills`;
    container.querySelector('#career-skill-inspector-glyph').style.setProperty('--skill-color', group.color);
    container.querySelector('.career-skill-inspector').style.setProperty('--skill-color', group.color);
    container.querySelector('#career-skill-inspector-category').textContent = group.title;
    container.querySelector('#career-skill-inspector-index').textContent = `— of ${groupCount}`;
    container.querySelector('#career-skill-inspector-title').textContent = 'Choose a skill';
    container.querySelector('#career-skill-inspector-context-label').textContent = `SKILL AREA / ${group.title}`;
    container.querySelector('#career-skill-inspector-context').textContent = `Select a ${group.title.toLowerCase()} node to see where it appears in the resume.`;

    container.querySelector('#career-skill-inspector-glyph').innerHTML = group.icon;
    container.querySelector('#career-skill-network-core-title').textContent = group.title.toUpperCase();
    skillNetworkStatus.textContent = expanded
      ? `Choose a skill in ${group.title}.`
      : `${group.title} section collapsed.`;

    if (skillIndex < 0) return;

    const skill = group.skills[skillIndex];
    const evidence = getSkillEvidence(skill, group);
    container.querySelector('#career-skill-inspector-glyph').textContent = getSkillNodeLabel(skill);
    container.querySelector('#career-skill-inspector-title').textContent = skill;
    container.querySelector('#career-skill-inspector-context-label').textContent = evidence.label;
    container.querySelector('#career-skill-inspector-context').textContent = evidence.description;
    container.querySelector('#career-skill-inspector-index').textContent = `${skillIndex + 1} of ${groupCount}`;
    skillNetworkStatus.textContent = `${skill} · ${group.title}`;
  };

  updateNetworkSelection(0, 0);

  const positionProjectPreview = (row, clientX, clientY) => {
    if (window.innerWidth <= 700) return;
    const preview = row.querySelector('.career-project-preview');
    const area = container.querySelector('.career-scroll').getBoundingClientRect();
    const windowElement = container.closest('.os-window');
    const windowRect = windowElement?.getBoundingClientRect();
    const windowStyle = windowElement && getComputedStyle(windowElement);
    const originLeft = windowRect ? windowRect.left + (parseFloat(windowStyle.borderLeftWidth) || 0) : 0;
    const originTop = windowRect ? windowRect.top + (parseFloat(windowStyle.borderTopWidth) || 0) : 0;
    const width = preview.offsetWidth;
    preview.style.setProperty('--career-preview-max-height', `${Math.max(120, area.height - 24)}px`);
    const height = preview.offsetHeight;
    const minLeft = area.left - originLeft + 12;
    const minTop = area.top - originTop + 12;
    const maxLeft = Math.max(minLeft, area.right - originLeft - width - 12);
    const maxTop = Math.max(minTop, area.bottom - originTop - height - 12);
    const left = Math.max(minLeft, Math.min(clientX + 18 - originLeft, maxLeft));
    const top = Math.max(minTop, Math.min(clientY + 18 - originTop, maxTop));
    preview.style.setProperty('--career-preview-left', `${left}px`);
    preview.style.setProperty('--career-preview-top', `${top}px`);
  };

  const setProjectPreviewRow = (activeRow, clearOtherActive = false) => {
    container.querySelectorAll('[data-career-project-row]').forEach(row => {
      row.classList.toggle('is-previewing', row === activeRow);
      if (clearOtherActive && row !== activeRow) row.classList.remove('is-active');
    });
  };

  container.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || event.target.closest('.career-project-preview')) return;
    const row = event.target.closest('[data-career-project-row]');
    if (row) {
      setProjectPreviewRow(row, true);
      positionProjectPreview(row, event.clientX, event.clientY);
    } else if (!container.querySelector('[data-career-project-row]:focus-within')) {
      setProjectPreviewRow(null);
    }
  });

  container.addEventListener('focusin', event => {
    const row = event.target.closest('[data-career-project-row]');
    if (!row) return;
    setProjectPreviewRow(row, true);
    const bounds = row.getBoundingClientRect();
    positionProjectPreview(row, bounds.left + 18, bounds.top + 18);
  });

  container.addEventListener('focusout', () => {
    requestAnimationFrame(() => {
      const focusedRow = container.querySelector('[data-career-project-row]:focus-within');
      const hoveredRow = container.querySelector('[data-career-project-row]:hover');
      setProjectPreviewRow(focusedRow || hoveredRow, true);
    });
  });

  container.querySelector('.career-project-list').addEventListener('pointerleave', () => {
    setProjectPreviewRow(container.querySelector('[data-career-project-row]:focus-within'));
  });

  container.addEventListener('click', event => {
    const sectionNode = event.target.closest('.career-skill-section-node');
    if (sectionNode) {
      const groupIndex = Number(sectionNode.dataset.selectSkillGroup);
      const collapseSection = groupIndex === activeSkillGroupIndex && isSkillSectionExpanded;
      updateNetworkSelection(groupIndex, collapseSection ? -1 : 0);
      return;
    }

    const categoryNode = event.target.closest('[data-select-skill-group]');
    if (categoryNode) {
      updateNetworkSelection(Number(categoryNode.dataset.selectSkillGroup), 0);
      return;
    }

    const skillNode = event.target.closest('[data-select-network-skill]');
    if (skillNode) {
      updateNetworkSelection(Number(skillNode.dataset.skillGroup), Number(skillNode.dataset.selectNetworkSkill));
      return;
    }

    const projectRow = event.target.closest('[data-career-project-row]');
    if (!projectRow || event.target.closest('a')) return;
    if (window.innerWidth <= 700) {
      const shouldOpen = !projectRow.classList.contains('is-active');
      container.querySelectorAll('[data-career-project-row]').forEach(row => {
        row.classList.toggle('is-active', row === projectRow && shouldOpen);
      });
      setProjectPreviewRow(null);
    }
  });

  skillGroupNavigation.addEventListener('keydown', event => {
    const categoryNode = event.target.closest('[data-select-skill-group]');
    if (!categoryNode || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1;
    const nextIndex = (Number(categoryNode.dataset.selectSkillGroup) + direction + skillGroups.length) % skillGroups.length;
    const nextCategory = skillGroupNavigation.querySelector(`[data-select-skill-group="${nextIndex}"]`);
    nextCategory.focus();
    updateNetworkSelection(nextIndex, 0);
  });

  skillNetwork.addEventListener('keydown', event => {
    const skillNode = event.target.closest('[data-select-network-skill]');
    if (!skillNode || !['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    const groupIndex = Number(skillNode.dataset.skillGroup);
    const group = skillGroups[groupIndex];
    const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1;
    const nextIndex = (Number(skillNode.dataset.selectNetworkSkill) + direction + group.skills.length) % group.skills.length;
    const nextSkill = skillNetworkNodes.querySelector(`[data-skill-group="${groupIndex}"][data-select-network-skill="${nextIndex}"]`);
    nextSkill.focus();
    updateNetworkSelection(groupIndex, nextIndex);
  });

  container.addEventListener('keydown', event => {
    if (!['Enter', ' '].includes(event.key)) return;
    if (!event.target.matches('[data-career-project-row]')) return;
    event.preventDefault();
    event.target.click();
  });

  return container;
}
