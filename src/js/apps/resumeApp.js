import { resumeData } from '../../data/resumeData.js';

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

export function createResumeAppContent() {
  const person = resumeData.personal;
  const skillGroups = [
    { title: 'Languages', color: '#e8949d', skills: resumeData.skills.languages },
    { title: 'Backend', color: '#79c3c9', skills: resumeData.skills.backend },
    { title: 'Frontend', color: '#ad9bc9', skills: resumeData.skills.frontend },
    { title: 'Databases', color: '#d2b474', skills: resumeData.skills.databases },
    { title: 'Architecture & systems', color: '#80b7a3', skills: resumeData.skills.architecture },
    { title: 'Tools & DevOps', color: '#aabd7e', skills: resumeData.skills.toolsAndDevops }
  ];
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
  const skillNetworkCenter = { x: 600, y: 350 };
  const skillNetworkSize = { width: 1200, height: 700 };
  const skillGroupAngles = [-90, -30, 30, 90, 150, 210];
  const skillGroupRadius = 210;
  const getSkillGroupPosition = groupIndex => {
    const angle = skillGroupAngles[groupIndex] * Math.PI / 180;
    return {
      x: skillNetworkCenter.x + Math.cos(angle) * skillGroupRadius,
      y: skillNetworkCenter.y + Math.sin(angle) * skillGroupRadius
    };
  };
  const getSkillNodePosition = (groupIndex, skillIndex) => {
    const group = skillGroups[groupIndex];
    const skillCount = group.skills.length;
    const groupAngle = skillGroupAngles[groupIndex];
    let nodeRadius = 320;
    let angleOffset;

    if (skillCount > 6) {
      const innerRingCount = Math.ceil(skillCount / 2);
      if (skillIndex < innerRingCount) {
        const innerIndex = skillIndex;
        const innerSpread = 44;
        nodeRadius = 330;
        angleOffset = innerSpread * (innerIndex / (innerRingCount - 1) - 0.5);
      } else {
        const outerIndex = skillIndex - innerRingCount;
        const outerRingCount = skillCount - innerRingCount;
        const outerSpread = 48;
        nodeRadius = 390;
        angleOffset = outerSpread * (outerIndex / (outerRingCount - 1) - 0.5);
      }
    } else {
      const spread = Math.min(48, 36 + skillCount * 2);
      angleOffset = skillCount === 1 ? 0 : spread * (skillIndex / (skillCount - 1) - 0.5);
    }

    const angle = (groupAngle + angleOffset) * Math.PI / 180;
    return {
      x: skillNetworkCenter.x + Math.cos(angle) * nodeRadius,
      y: skillNetworkCenter.y + Math.sin(angle) * nodeRadius
    };
  };
  const getSkillNodeLabel = skill => {
    const knownLabels = {
      JavaScript: 'JS',
      TypeScript: 'TS',
      'CodeIgniter 4': 'CI4',
      'REST APIs': 'REST',
      SQLAlchemy: 'SQLA',
      'React.js': 'React',
      PostgreSQL: 'PG',
      pgvector: 'pgV',
      'Full-Text Search': 'FTS',
      'Change Data Capture (CDC)': 'CDC',
      'Write-Ahead Logging (WAL)': 'WAL',
      Authentication: 'Auth',
      'Background Workers': 'Work',
      Postman: 'Postman'
    };
    if (knownLabels[skill]) return knownLabels[skill];
    return skill.length > 6 ? skill.slice(0, 5) : skill;
  };
  const createSkillNetworkLines = () => {
    const categoryLines = skillGroups.map((group, groupIndex) => {
      const categoryPosition = getSkillGroupPosition(groupIndex);
      const skillLines = group.skills.map((skill, skillIndex) => {
        const position = getSkillNodePosition(groupIndex, skillIndex);
        return `<line class="career-skill-network-skill-line" x1="${categoryPosition.x.toFixed(1)}" y1="${categoryPosition.y.toFixed(1)}" x2="${position.x.toFixed(1)}" y2="${position.y.toFixed(1)}" />`;
      }).join('');
      return `
        <g class="career-skill-network-branch-lines" data-skill-branch-line="${groupIndex}" style="--skill-color:${group.color}">
          <line class="career-skill-network-category-line" x1="${skillNetworkCenter.x}" y1="${skillNetworkCenter.y}" x2="${categoryPosition.x.toFixed(1)}" y2="${categoryPosition.y.toFixed(1)}" />
          ${skillLines}
        </g>
      `;
    }).join('');
    return `<circle class="career-skill-network-orbit" cx="${skillNetworkCenter.x}" cy="${skillNetworkCenter.y}" r="196" />${categoryLines}`;
  };
  const createSkillNetworkBranches = () => skillGroups.map((group, groupIndex) => {
    const categoryPosition = getSkillGroupPosition(groupIndex);
    return `
      <section class="career-skill-branch" data-skill-branch="${groupIndex}" style="--skill-color:${group.color}">
        <button class="career-skill-category-node" type="button" data-select-skill-group="${groupIndex}" aria-pressed="false" aria-label="${escapeHTML(group.title)}, ${group.skills.length} connected skills" title="${escapeHTML(group.title)}" style="--node-left:${(categoryPosition.x / skillNetworkSize.width * 100).toFixed(2)}%;--node-top:${(categoryPosition.y / skillNetworkSize.height * 100).toFixed(2)}%">
          <i aria-hidden="true"></i>
          <span>${escapeHTML(group.title)}</span>
          <small>${String(group.skills.length).padStart(2, '0')}</small>
        </button>
        ${group.skills.map((skill, skillIndex) => {
          const position = getSkillNodePosition(groupIndex, skillIndex);
          return `
            <button class="career-skill-network-node" type="button" data-skill-group="${groupIndex}" data-select-network-skill="${skillIndex}" aria-pressed="false" aria-label="${escapeHTML(skill)}, skill ${skillIndex + 1} of ${group.skills.length} in ${escapeHTML(group.title)}" title="${escapeHTML(skill)}" style="--node-left:${(position.x / skillNetworkSize.width * 100).toFixed(2)}%;--node-top:${(position.y / skillNetworkSize.height * 100).toFixed(2)}%">
              <span>${escapeHTML(getSkillNodeLabel(skill))}</span>
            </button>
          `;
        }).join('')}
      </section>
    `;
  }).join('');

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
          <span>03 / SKILL NETWORK</span>
          <div>
            <h2 id="career-skills-title">Skills in<br /><em>context.</em></h2>
            <p>Explore the tools and systems connected to my work.</p>
          </div>
        </div>
        <div class="career-skill-map">
          <div class="career-skill-map-header">
            <div>
              <span>ONE CONNECTED NETWORK</span>
              <p>Choose any discipline or skill node to follow its branch.</p>
            </div>
            <span class="career-skill-map-total">${skillGroups.length} DISCIPLINES <i>/</i> ${totalSkills} SKILLS</span>
          </div>
          <div class="career-skill-network" id="career-skill-network" role="group" aria-label="Nested interactive network of skills">
            <svg class="career-skill-network-lines" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <g id="career-skill-network-edges">${createSkillNetworkLines()}</g>
            </svg>
            <button class="career-skill-network-core" id="career-skill-network-core" type="button" data-reset-skill-network aria-label="Reset skill network selection" aria-live="polite" aria-atomic="true">
              <span id="career-skill-network-category">ENGINEERING NETWORK</span>
              <strong id="career-skill-network-skill">${totalSkills} connected skills</strong>
              <small id="career-skill-network-count">Select any node</small>
            </button>
            <div class="career-skill-network-branches" id="career-skill-network-branches" role="group" aria-label="All skill disciplines and nodes">
              ${createSkillNetworkBranches()}
            </div>
          </div>
          <div class="career-skill-map-footer">
            <span><i aria-hidden="true"></i> SELECT A NODE TO TRACE ITS CONNECTION</span>
            <span id="career-skill-map-status" aria-live="polite">ALL ${totalSkills} NODES VISIBLE</span>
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

  const skillNetworkBranches = container.querySelector('#career-skill-network-branches');
  const skillNetworkEdges = container.querySelector('#career-skill-network-edges');
  const skillNetworkCore = container.querySelector('#career-skill-network-core');
  const skillNetworkStatus = container.querySelector('#career-skill-map-status');
  let activeSkillGroupIndex = -1;
  let activeSkillIndex = -1;

  const updateNetworkSelection = (groupIndex = -1, skillIndex = -1) => {
    const group = skillGroups[groupIndex];
    if (groupIndex >= skillGroups.length || (skillIndex >= 0 && !group?.skills[skillIndex])) return;

    activeSkillGroupIndex = group ? groupIndex : -1;
    activeSkillIndex = group && skillIndex >= 0 ? skillIndex : -1;
    skillNetworkBranches.querySelectorAll('[data-skill-branch]').forEach(branch => {
      const selectedGroup = Number(branch.dataset.skillBranch) === activeSkillGroupIndex;
      branch.classList.toggle('is-active', selectedGroup);
      const categoryButton = branch.querySelector('[data-select-skill-group]');
      categoryButton.classList.toggle('is-selected', selectedGroup);
      categoryButton.setAttribute('aria-pressed', String(selectedGroup));
      branch.querySelectorAll('[data-select-network-skill]').forEach(node => {
        const selectedSkill = selectedGroup && Number(node.dataset.selectNetworkSkill) === activeSkillIndex;
        node.classList.toggle('is-branch-active', selectedGroup);
        node.classList.toggle('is-selected', selectedSkill);
        node.setAttribute('aria-pressed', String(selectedSkill));
      });
    });
    skillNetworkEdges.querySelectorAll('[data-skill-branch-line]').forEach(line => {
      line.classList.toggle('is-active', Number(line.dataset.skillBranchLine) === activeSkillGroupIndex);
    });

    if (!group) {
      container.querySelector('#career-skill-network-category').textContent = 'ENGINEERING NETWORK';
      container.querySelector('#career-skill-network-skill').textContent = `${totalSkills} connected skills`;
      container.querySelector('#career-skill-network-count').textContent = 'Select any node';
      skillNetworkCore.style.removeProperty('--skill-color');
      skillNetworkStatus.textContent = `ALL ${totalSkills} NODES VISIBLE`;
      return;
    }

    skillNetworkCore.style.setProperty('--skill-color', group.color);
    if (activeSkillIndex < 0) {
      container.querySelector('#career-skill-network-category').textContent = 'DISCIPLINE NODE';
      container.querySelector('#career-skill-network-skill').textContent = group.title;
      container.querySelector('#career-skill-network-count').textContent = `${group.skills.length} CONNECTED SKILLS`;
      skillNetworkStatus.textContent = `${group.title.toUpperCase()} · ${group.skills.length} CONNECTED SKILLS`;
      return;
    }

    const skill = group.skills[activeSkillIndex];
    const nodeNumber = String(activeSkillIndex + 1).padStart(2, '0');
    const groupSize = String(group.skills.length).padStart(2, '0');
    container.querySelector('#career-skill-network-category').textContent = `${group.title.toUpperCase()} · SKILL`;
    container.querySelector('#career-skill-network-skill').textContent = skill;
    container.querySelector('#career-skill-network-count').textContent = `NODE ${nodeNumber} / ${groupSize}`;
    skillNetworkStatus.textContent = `${group.title.toUpperCase()} · NODE ${nodeNumber} OF ${groupSize}`;
  };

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
    if (event.target.closest('[data-reset-skill-network]')) {
      updateNetworkSelection();
      return;
    }

    const categoryNode = event.target.closest('[data-select-skill-group]');
    if (categoryNode) {
      updateNetworkSelection(Number(categoryNode.dataset.selectSkillGroup));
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

  skillNetworkBranches.addEventListener('keydown', event => {
    const categoryNode = event.target.closest('[data-select-skill-group]');
    if (categoryNode && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (Number(categoryNode.dataset.selectSkillGroup) + direction + skillGroups.length) % skillGroups.length;
      const nextCategory = skillNetworkBranches.querySelector(`[data-select-skill-group="${nextIndex}"]`);
      nextCategory.focus();
      updateNetworkSelection(nextIndex);
      return;
    }

    const skillNode = event.target.closest('[data-select-network-skill]');
    if (!skillNode || !['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    const groupIndex = Number(skillNode.dataset.skillGroup);
    const group = skillGroups[groupIndex];
    const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1;
    const nextIndex = (Number(skillNode.dataset.selectNetworkSkill) + direction + group.skills.length) % group.skills.length;
    const nextSkill = skillNetworkBranches.querySelector(`[data-skill-group="${groupIndex}"][data-select-network-skill="${nextIndex}"]`);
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
