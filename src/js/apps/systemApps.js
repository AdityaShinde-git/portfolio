import { resumeData } from '../../data/resumeData.js';

const NOTES_KEY = 'aditya-os-notes';

export function getSavedNote() {
  return localStorage.getItem(NOTES_KEY) || '';
}

export function createFilesAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app files-app';
  const contactPreview = [
    `BEGIN:VCARD`,
    `FN:${resumeData.personal.name}`,
    `TITLE:${resumeData.personal.title}`,
    `EMAIL:${resumeData.personal.email}`,
    `TEL:${resumeData.personal.phone}`,
    `URL:https://${resumeData.personal.portfolio}`,
    `END:VCARD`
  ].join('\n');

  const fileSystem = {
    home: [
      { kind: 'folder', name: 'Desktop', folder: 'desktop', modified: 'Today' },
      { kind: 'folder', name: 'Documents', folder: 'documents', modified: 'Today' },
      { kind: 'folder', name: 'Downloads', folder: 'downloads', modified: 'Yesterday' },
      { kind: 'folder', name: 'Projects', folder: 'projects', modified: 'Today' },
      { kind: 'file', name: 'Aditya Shinde Resume.pdf', type: 'PDF document', size: '184 KB', modified: 'Nov 14, 2026', url: '/Aditya-Shinde-Resume.pdf' },
      { kind: 'file', name: 'Contact Card.vcf', type: 'Contact card', size: '2 KB', modified: 'Oct 02, 2026', previewText: contactPreview }
    ],
    desktop: [
      { kind: 'folder', name: 'Projects', folder: 'projects', modified: 'Today' },
      { kind: 'file', name: 'Aditya Shinde Resume.pdf', type: 'PDF document', size: '184 KB', modified: 'Nov 14, 2026', url: '/Aditya-Shinde-Resume.pdf' },
      { kind: 'file', name: 'Contact Card.vcf', type: 'Contact card', size: '2 KB', modified: 'Oct 02, 2026', previewText: contactPreview },
      {
        kind: 'file',
        name: 'Notes.txt',
        type: 'Text document',
        size: 'Saved locally',
        modified: 'Today',
        getPreviewText: () => getSavedNote().trim() || 'No notes have been saved yet. Open the Notes app to write your first note.'
      }
    ],
    documents: [
      { kind: 'folder', name: 'Career Profile', folder: 'career', modified: 'Jun 12, 2026' },
      { kind: 'file', name: 'Aditya Shinde Resume.pdf', type: 'PDF document', size: '184 KB', modified: 'Nov 14, 2026', url: '/Aditya-Shinde-Resume.pdf' },
      { kind: 'file', name: 'Contact Card.vcf', type: 'Contact card', size: '2 KB', modified: 'Oct 02, 2026', previewText: contactPreview }
    ],
    career: [
      { kind: 'file', name: 'Experience.md', type: 'Markdown document', size: '8 KB', modified: 'Jun 12, 2026', previewText: resumeData.experience.map(role => `${role.role} — ${role.company} (${role.period})\n${role.highlights.map(highlight => `• ${highlight}`).join('\n')}`).join('\n\n') },
      { kind: 'file', name: 'Education.md', type: 'Markdown document', size: '3 KB', modified: 'Apr 25, 2025', previewText: `${resumeData.personal.degree}\n${resumeData.personal.university}\n${resumeData.personal.educationPeriod}\nCGPA: ${resumeData.personal.cgpa}` },
      { kind: 'file', name: 'Profile Summary.md', type: 'Markdown document', size: '4 KB', modified: 'Jun 12, 2026', previewText: resumeData.personal.summary }
    ],
    downloads: [
      { kind: 'file', name: 'Aditya Shinde Resume.pdf', type: 'PDF document', size: '184 KB', modified: 'Nov 14, 2026', url: '/Aditya-Shinde-Resume.pdf' },
      { kind: 'file', name: 'Selected Projects.url', type: 'Internet shortcut', size: '1 KB', modified: 'Nov 10, 2026', action: 'projects' }
    ],
    projects: resumeData.projects.map(project => ({
      kind: 'folder',
      name: project.title.split('—')[0].trim(),
      folder: `project-${project.id}`,
      projectId: project.id,
      modified: 'Jun 12, 2026'
    }))
  };
  const folderLabels = {
    home: 'Home',
    desktop: 'Desktop',
    documents: 'Documents',
    downloads: 'Downloads',
    projects: 'Projects',
    career: 'Career Profile'
  };
  const folderParents = {
    desktop: 'home',
    documents: 'home',
    downloads: 'home',
    projects: 'home',
    career: 'documents'
  };

  resumeData.projects.forEach(project => {
    const folderKey = `project-${project.id}`;
    folderLabels[folderKey] = project.title.split('—')[0].trim();
    folderParents[folderKey] = 'projects';
    fileSystem[folderKey] = [
      { kind: 'file', name: 'Project Brief.md', type: 'Markdown document', size: '6 KB', modified: 'Jun 12, 2026', projectId: project.id, previewText: `${project.title}\n${project.subtitle}\n\n${project.overview}\n\nTechnologies\n${project.tech.join(', ')}` },
      { kind: 'file', name: 'Case Study.html', type: 'Web document', size: 'Open in portfolio', modified: 'Jun 12, 2026', action: 'projects', projectId: project.id },
      ...(project.github
        ? [{ kind: 'file', name: 'Source Repository.url', type: 'Internet shortcut', size: '1 KB', modified: 'Jun 12, 2026', url: project.github }]
        : [])
    ];
  });

  const explorerTabs = [{
    id: 'folder-home',
    kind: 'folder',
    label: 'Home',
    folder: 'home',
    history: ['home'],
    historyIndex: 0,
    viewMode: 'list'
  }];
  let activeTabId = 'folder-home';
  let tabSequence = 0;
  let currentFolder = 'home';
  let history = ['home'];
  let historyIndex = 0;
  let selectedIndex = -1;
  let viewMode = 'list';

  const getActiveTab = () => explorerTabs.find(tab => tab.id === activeTabId);
  const saveFolderTabState = () => {
    const activeTab = getActiveTab();
    if (!activeTab || activeTab.kind !== 'folder') return;
    activeTab.folder = currentFolder;
    activeTab.label = folderLabels[currentFolder];
    activeTab.history = [...history];
    activeTab.historyIndex = historyIndex;
    activeTab.viewMode = viewMode;
  };
  const loadFolderTabState = tab => {
    currentFolder = tab.folder;
    history = [...tab.history];
    historyIndex = tab.historyIndex;
    viewMode = tab.viewMode;
    selectedIndex = -1;
  };

  const activateTab = tabId => {
    saveFolderTabState();
    const tab = explorerTabs.find(candidate => candidate.id === tabId);
    if (!tab) return;
    activeTabId = tabId;
    if (tab.kind === 'folder') loadFolderTabState(tab);
    render();
  };

  const createFolderTab = folder => {
    const tab = {
      id: `folder-${++tabSequence}`,
      kind: 'folder',
      label: folderLabels[folder],
      folder,
      history: [folder],
      historyIndex: 0,
      viewMode: 'list'
    };
    saveFolderTabState();
    explorerTabs.push(tab);
    activeTabId = tab.id;
    loadFolderTabState(tab);
    render();
  };

  const getFolderPath = folder => {
    const path = [];
    let key = folder;
    while (key) {
      path.unshift(key);
      key = folderParents[key];
    }
    return path;
  };
  const getItemPath = item => {
    const parentFolder = item.kind === 'folder'
      ? (folderParents[item.folder] || 'home')
      : currentFolder;
    const path = getFolderPath(parentFolder);
    path.push(item.name);
    return `\\${path.map(key => folderLabels[key] || key).join('\\')}`;
  };
  const openFileTab = item => {
    const path = getItemPath(item);
    const tabId = `file:${path}`;
    let tab = explorerTabs.find(candidate => candidate.id === tabId);
    if (!tab) {
      tab = { id: tabId, kind: 'file', label: item.name, item, path };
      saveFolderTabState();
      explorerTabs.push(tab);
    }
    activeTabId = tab.id;
    render();
  };

  const showDialog = (item, mode) => {
    container.querySelector('.explorer-dialog-backdrop')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'explorer-dialog-backdrop';
    overlay.innerHTML = `
      <section class="explorer-dialog ${mode === 'preview' ? 'is-preview' : ''}" role="dialog" aria-modal="true" aria-labelledby="explorer-dialog-title">
        <header><h2 id="explorer-dialog-title"></h2><button type="button" data-dialog-close aria-label="Close dialog">×</button></header>
        <main class="explorer-dialog-content"></main>
        <footer class="explorer-dialog-actions"><button type="button" class="explorer-dialog-close" data-dialog-close>Close</button></footer>
      </section>
    `;
    const title = overlay.querySelector('#explorer-dialog-title');
    const content = overlay.querySelector('.explorer-dialog-content');
    const actions = overlay.querySelector('.explorer-dialog-actions');
    title.textContent = mode === 'preview' ? item.name : `${item.name} Properties`;

    if (mode === 'preview') {
      if (item.name.toLowerCase().endsWith('.pdf') && item.url) {
        const frame = document.createElement('iframe');
        frame.title = `Preview of ${item.name}`;
        frame.src = item.url;
        content.appendChild(frame);
        const openLink = document.createElement('a');
        openLink.href = item.url;
        openLink.target = '_blank';
        openLink.rel = 'noopener noreferrer';
        openLink.textContent = 'Open in browser';
        openLink.className = 'explorer-dialog-link';
        actions.insertBefore(openLink, actions.firstChild);
      } else {
        const text = document.createElement('pre');
        try {
          const previewText = item.getPreviewText ? item.getPreviewText() : item.previewText;
          text.textContent = typeof previewText === 'string' && previewText.trim()
            ? previewText
            : 'This text file is empty.';
        } catch (error) {
          text.textContent = `Preview unavailable: ${error.message}`;
        }
        content.appendChild(text);
      }
    } else {
      const properties = document.createElement('dl');
      [
        ['Type', item.kind === 'folder' ? 'File folder' : item.type],
        ['Location', getItemPath(item).split('\\').slice(0, -1).join('\\') || '\\'],
        ['Modified', item.modified],
        ['Size', item.kind === 'folder' ? `${fileSystem[item.folder]?.length || 0} items` : item.size]
      ].forEach(([label, value]) => {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        term.textContent = label;
        description.textContent = value || '—';
        row.append(term, description);
        properties.appendChild(row);
      });
      content.appendChild(properties);
    }

    overlay.addEventListener('click', event => {
      if (event.target === overlay || event.target.closest('[data-dialog-close]')) overlay.remove();
    });
    overlay.addEventListener('keydown', event => {
      if (event.key === 'Escape') overlay.remove();
    });
    container.appendChild(overlay);
    overlay.querySelector('[data-dialog-close]').focus();
  };

  const getItemIcon = item => item.kind === 'folder'
    ? '<svg viewBox="0 0 32 26" aria-hidden="true"><path fill="#e7b94f" d="M2 5a2 2 0 0 1 2-2h8l3 3h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/><path fill="#f3d37b" d="M2 9h28l-2.4 12a2 2 0 0 1-2 1.6H4.4a2 2 0 0 1-2-1.6z"/></svg>'
    : item.name.endsWith('.pdf')
      ? '<svg viewBox="0 0 26 30" aria-hidden="true"><path fill="#f3f4f6" d="M4 1h12l7 7v20H4z"/><path fill="#d75950" d="M4 17h19v7H4z"/><path fill="#d1d5db" d="M16 1v7h7"/></svg>'
      : '<svg viewBox="0 0 26 30" aria-hidden="true"><path fill="#e5e9ef" d="M4 1h12l7 7v20H4z"/><path fill="#c8d0db" d="M16 1v7h7"/><path stroke="#8190a3" stroke-width="1.5" d="M8 14h10M8 18h10M8 22h7"/></svg>';

  const openItem = item => {
    if (item.kind === 'folder') {
      navigate(item.folder);
      return;
    }
    if (item.name.toLowerCase().endsWith('.pdf') || item.previewText || item.getPreviewText) {
      openFileTab(item);
      return;
    }
    if (item.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (item.action) {
      window.openAppByName?.(item.action, true, true, item.projectId || '');
    }
  };

  const renderDetails = item => {
    const details = container.querySelector('.explorer-details');
    if (!item) {
      details.innerHTML = '<div class="explorer-details-empty">Select an item to see its details.</div>';
      return;
    }
    const isFolder = item.kind === 'folder';
    const canPreview = item.name.toLowerCase().endsWith('.pdf') || item.previewText || item.getPreviewText;
    details.innerHTML = `
      <div class="explorer-preview-icon ${isFolder ? 'is-folder' : ''}">${getItemIcon(item)}</div>
      <h3>${item.name}</h3>
      <dl>
        <div><dt>Type</dt><dd>${isFolder ? 'File folder' : item.type}</dd></div>
        <div><dt>Location</dt><dd>${getFolderPath(currentFolder).map(key => folderLabels[key]).join(' › ')}</dd></div>
        <div><dt>Modified</dt><dd>${item.modified}</dd></div>
        <div><dt>Size</dt><dd>${isFolder ? `${fileSystem[item.folder]?.length || 0} items` : item.size}</dd></div>
      </dl>
      ${isFolder ? '' : `<button class="explorer-open-button" type="button" data-open-selected>${canPreview ? 'Preview' : 'Open'}</button>`}
    `;
  };

  const render = () => {
    const items = fileSystem[currentFolder] || [];
    const path = getFolderPath(currentFolder);
    const activeTab = getActiveTab();
    const isFileTab = activeTab.kind === 'file';
    selectedIndex = -1;
    container.innerHTML = `
      <div class="explorer-window">
        <aside class="explorer-sidebar" aria-label="File locations">
          <div class="explorer-sidebar-label">Quick access</div>
          <button type="button" class="explorer-place ${currentFolder === 'home' ? 'is-current' : ''}" data-folder="home"><span class="place-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-7h6v7"/></svg></span>Home</button>
          <button type="button" class="explorer-place ${currentFolder === 'desktop' ? 'is-current' : ''}" data-folder="desktop"><span class="place-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="1"/><path d="M8 21h8m-4-4v4"/></svg></span>Desktop</button>
          <button type="button" class="explorer-place ${currentFolder === 'documents' || currentFolder === 'career' ? 'is-current' : ''}" data-folder="documents"><span class="place-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6m-6 4h6"/></svg></span>Documents</button>
          <button type="button" class="explorer-place ${currentFolder === 'downloads' ? 'is-current' : ''}" data-folder="downloads"><span class="place-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/></svg></span>Downloads</button>
          <div class="explorer-sidebar-label explorer-sidebar-device">This PC</div>
          <button type="button" class="explorer-place ${currentFolder === 'projects' || currentFolder.startsWith('project-') ? 'is-current' : ''}" data-folder="projects"><span class="place-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h7l2 2h9v10H3zM3 9h18"/></svg></span>Projects</button>
          <div class="explorer-sidebar-divider"></div>
          <div class="explorer-sidebar-caption">Portfolio locations</div>
        </aside>
        <main class="explorer-main">
          <div class="explorer-tabs" role="tablist" aria-label="File Explorer tabs">
            ${explorerTabs.map(tab => `
              <div class="explorer-tab ${tab.id === activeTabId ? 'is-active' : ''}">
                <button type="button" role="tab" data-explorer-tab="${tab.id}" aria-selected="${tab.id === activeTabId}" title="${tab.label}">${tab.label}</button>
                ${tab.id === 'folder-home' ? '' : `<button type="button" class="explorer-tab-close" data-close-explorer-tab="${tab.id}" aria-label="Close ${tab.label} tab">×</button>`}
              </div>
            `).join('')}
            <button type="button" class="explorer-new-tab" data-new-explorer-tab aria-label="Open a new Home tab" title="New tab">+</button>
          </div>
          <div class="explorer-toolbar" ${isFileTab ? 'hidden' : ''}>
            <div class="explorer-nav-buttons">
              <button type="button" data-history="back" aria-label="Back" title="Back" ${historyIndex === 0 ? 'disabled' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg></button>
              <button type="button" data-history="forward" aria-label="Forward" title="Forward" ${historyIndex === history.length - 1 ? 'disabled' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 5 7 7-7 7"/></svg></button>
              <button type="button" data-history="up" aria-label="Up" title="Up one level" ${currentFolder === 'home' ? 'disabled' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button>
              <button type="button" data-history="refresh" aria-label="Refresh" title="Refresh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5"/><path d="M20 12a8 8 0 1 1-2.3-5.7L20 9"/></svg></button>
            </div>
            <nav class="explorer-breadcrumb" aria-label="Current folder">
              ${path.map((key, index) => `<button type="button" data-path-index="${index}" ${index === path.length - 1 ? 'aria-current="page"' : ''}>${folderLabels[key]}</button>`).join('<span aria-hidden="true">›</span>')}
            </nav>
            <label class="explorer-search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 4.5 4.5"></path></svg>
              <input type="search" class="files-search" placeholder="Search ${folderLabels[currentFolder]}" aria-label="Search current folder">
            </label>
          </div>
          <section class="explorer-document-view" aria-label="Document preview" ${isFileTab ? '' : 'hidden'}></section>
          <div class="explorer-content" ${isFileTab ? 'hidden' : ''}>
            <section class="explorer-list-panel" aria-label="Folder contents">
              <div class="explorer-list-toolbar">
                <span>${folderLabels[currentFolder]}</span>
                <button type="button" class="explorer-view-toggle" data-toggle-view aria-label="Switch to grid view" title="Change view">☷</button>
              </div>
              <div class="explorer-column-headings"><span>Name</span><span>Date modified</span><span>Type</span><span>Size</span></div>
              <div class="explorer-file-list" role="list"></div>
              <div class="explorer-empty" hidden>No items match this search.</div>
            </section>
            <aside class="explorer-details" aria-label="Item details">
              <div class="explorer-details-empty">Select an item to see its details.</div>
            </aside>
          </div>
          <footer class="explorer-status" ${isFileTab ? 'hidden' : ''}></footer>
        </main>
        <div class="explorer-context-menu" role="menu" hidden></div>
      </div>
    `;
    renderRows(items);
    renderDocumentTab();
  };

  const renderRows = items => {
    const list = container.querySelector('.explorer-file-list');
    const search = container.querySelector('.files-search').value.trim().toLowerCase();
    const visibleItems = items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.name.toLowerCase().includes(search));
    list.classList.toggle('is-grid-view', viewMode === 'grid');
    list.innerHTML = visibleItems.map(({ item, index }) => `
      <button type="button" class="explorer-file-row" data-item-index="${index}" aria-selected="${index === selectedIndex}">
        <span class="explorer-file-name"><span class="explorer-file-icon">${getItemIcon(item)}</span><span>${item.name}</span></span>
        <span>${item.modified}</span>
        <span>${item.kind === 'folder' ? 'File folder' : item.type}</span>
        <span>${item.kind === 'folder' ? '' : item.size}</span>
      </button>
    `).join('');
    container.querySelector('.explorer-empty').hidden = visibleItems.length > 0;
    container.querySelector('.explorer-status').textContent = `${items.length} items${selectedIndex >= 0 ? ' · 1 item selected' : ''}`;
  };

  const renderDocumentTab = () => {
    const activeTab = getActiveTab();
    const view = container.querySelector('.explorer-document-view');
    if (!activeTab || activeTab.kind !== 'file') return;

    const toolbar = document.createElement('header');
    toolbar.className = 'explorer-document-toolbar';
    const location = document.createElement('span');
    location.textContent = activeTab.path;
    toolbar.appendChild(location);
    const actions = document.createElement('div');
    actions.className = 'explorer-document-actions';

    if (activeTab.item.url) {
      const openLink = document.createElement('a');
      openLink.href = activeTab.item.url;
      openLink.target = '_blank';
      openLink.rel = 'noopener noreferrer';
      openLink.textContent = 'Open externally';
      actions.appendChild(openLink);
      if (activeTab.item.name.toLowerCase().endsWith('.pdf')) {
        const downloadLink = document.createElement('a');
        downloadLink.href = activeTab.item.url;
        downloadLink.download = activeTab.item.name;
        downloadLink.textContent = 'Download';
        actions.appendChild(downloadLink);
      }
    }

    toolbar.appendChild(actions);
    const content = document.createElement('div');
    content.className = 'explorer-document-content';
    if (activeTab.item.name.toLowerCase().endsWith('.pdf') && activeTab.item.url) {
      const frame = document.createElement('iframe');
      frame.title = `Preview of ${activeTab.item.name}`;
      frame.src = activeTab.item.url;
      content.appendChild(frame);
    } else {
      const text = document.createElement('pre');
      try {
        const previewText = activeTab.item.getPreviewText
          ? activeTab.item.getPreviewText()
          : activeTab.item.previewText;
        text.textContent = typeof previewText === 'string' && previewText.trim()
          ? previewText
          : 'This text file is empty.';
      } catch (error) {
        text.textContent = `Preview unavailable: ${error.message}`;
      }
      content.appendChild(text);
    }

    view.replaceChildren(toolbar, content);
  };

  const navigate = (folder, addHistory = true) => {
    if (!fileSystem[folder]) return;
    if (getActiveTab().kind === 'file') {
      const folderTab = [...explorerTabs].reverse().find(tab => tab.kind === 'folder');
      if (folderTab) {
        activeTabId = folderTab.id;
        loadFolderTabState(folderTab);
      }
    }
    currentFolder = folder;
    selectedIndex = -1;
    if (addHistory) {
      history.splice(historyIndex + 1);
      history.push(folder);
      historyIndex = history.length - 1;
    }
    saveFolderTabState();
    render();
  };

  const closeExplorerTab = tabId => {
    if (tabId === 'folder-home') return;
    const index = explorerTabs.findIndex(tab => tab.id === tabId);
    if (index < 0) return;
    explorerTabs.splice(index, 1);
    if (activeTabId === tabId) {
      const fallbackTab = [...explorerTabs].reverse().find(tab => tab.kind === 'folder') || explorerTabs[0];
      activeTabId = fallbackTab.id;
      if (fallbackTab.kind === 'folder') loadFolderTabState(fallbackTab);
    }
    render();
  };

  const hideContextMenu = () => {
    const menu = container.querySelector('.explorer-context-menu');
    if (menu) menu.hidden = true;
  };

  const showContextMenu = (event, item = null) => {
    const host = container.querySelector('.explorer-window');
    const menu = container.querySelector('.explorer-context-menu');
    const options = item
      ? [
          ['open', 'Open'],
          ...(item.kind === 'folder' ? [['open-in-new-tab', 'Open in new tab']] : []),
          ...((item.kind === 'file' && (item.name.toLowerCase().endsWith('.pdf') || item.previewText || item.getPreviewText)) ? [['preview', 'Preview']] : []),
          ['properties', 'Properties'],
          ['copy-location', 'Copy location']
        ]
      : [
          ['refresh', 'Refresh'],
          ['toggle-view', `Switch to ${viewMode === 'list' ? 'grid' : 'list'} view`]
        ];
    menu.innerHTML = options.map(([action, label]) => `<button type="button" role="menuitem" data-context-action="${action}">${label}</button>`).join('');
    const bounds = host.getBoundingClientRect();
    menu.style.left = `${Math.max(4, Math.min(event.clientX - bounds.left, bounds.width - 188))}px`;
    menu.style.top = `${Math.max(4, Math.min(event.clientY - bounds.top, bounds.height - options.length * 38 - 8))}px`;
    menu.hidden = false;
    menu.querySelector('button')?.focus();
  };

  container.addEventListener('click', event => {
    const contextAction = event.target.closest('[data-context-action]');
    if (contextAction) {
      const action = contextAction.dataset.contextAction;
      const item = selectedIndex >= 0 ? (fileSystem[currentFolder] || [])[selectedIndex] : null;
      hideContextMenu();
      if (action === 'open' && item) openItem(item);
      if (action === 'open-in-new-tab' && item?.kind === 'folder') createFolderTab(item.folder);
      if (action === 'preview' && item) openFileTab(item);
      if (action === 'properties' && item) showDialog(item, 'properties');
      if (action === 'refresh') render();
      if (action === 'toggle-view') {
        viewMode = viewMode === 'list' ? 'grid' : 'list';
        render();
      }
      if (action === 'copy-location' && item) {
        if (!navigator.clipboard?.writeText) {
          container.querySelector('.explorer-status').textContent = 'Clipboard access is unavailable in this browser.';
        } else {
          navigator.clipboard.writeText(getItemPath(item)).then(
            () => { container.querySelector('.explorer-status').textContent = 'Location copied.'; },
            error => { container.querySelector('.explorer-status').textContent = `Could not copy location: ${error.message}`; }
          );
        }
      }
      return;
    }
    if (!event.target.closest('.explorer-context-menu')) hideContextMenu();

    const closeTabButton = event.target.closest('[data-close-explorer-tab]');
    if (closeTabButton) {
      closeExplorerTab(closeTabButton.dataset.closeExplorerTab);
      return;
    }
    const tabButton = event.target.closest('[data-explorer-tab]');
    if (tabButton) {
      activateTab(tabButton.dataset.explorerTab);
      return;
    }
    if (event.target.closest('[data-new-explorer-tab]')) {
      createFolderTab('home');
      return;
    }

    const place = event.target.closest('[data-folder]');
    if (place) {
      navigate(place.dataset.folder);
      return;
    }
    const pathButton = event.target.closest('[data-path-index]');
    if (pathButton) {
      navigate(getFolderPath(currentFolder)[Number(pathButton.dataset.pathIndex)]);
      return;
    }
    const historyButton = event.target.closest('[data-history]');
    if (historyButton) {
      const direction = historyButton.dataset.history;
      if (direction === 'back' && historyIndex > 0) historyIndex -= 1;
      if (direction === 'forward' && historyIndex < history.length - 1) historyIndex += 1;
      if (direction === 'up' && folderParents[currentFolder]) {
        navigate(folderParents[currentFolder]);
        return;
      }
      if (direction === 'refresh') {
        render();
        return;
      }
      navigate(history[historyIndex], false);
      return;
    }
    const viewButton = event.target.closest('[data-toggle-view]');
    if (viewButton) {
      viewMode = viewMode === 'list' ? 'grid' : 'list';
      viewButton.setAttribute('aria-label', `Switch to ${viewMode === 'list' ? 'grid' : 'list'} view`);
      renderRows(fileSystem[currentFolder] || []);
      return;
    }
    const row = event.target.closest('[data-item-index]');
    if (row) {
      selectedIndex = Number(row.dataset.itemIndex);
      container.querySelectorAll('.explorer-file-row').forEach(fileRow => {
        fileRow.setAttribute('aria-selected', String(Number(fileRow.dataset.itemIndex) === selectedIndex));
      });
      renderDetails((fileSystem[currentFolder] || [])[selectedIndex]);
      container.querySelector('.explorer-status').textContent = `${(fileSystem[currentFolder] || []).length} items · 1 item selected`;
      return;
    }
    if (event.target.closest('[data-open-selected]') && selectedIndex >= 0) {
      openItem((fileSystem[currentFolder] || [])[selectedIndex]);
    }
  });

  container.addEventListener('contextmenu', event => {
    event.stopPropagation();
    const row = event.target.closest('[data-item-index]');
    if (!row && !event.target.closest('.explorer-list-panel')) return;
    event.preventDefault();
    if (row) {
      selectedIndex = Number(row.dataset.itemIndex);
      renderRows(fileSystem[currentFolder] || []);
      renderDetails((fileSystem[currentFolder] || [])[selectedIndex]);
      showContextMenu(event, (fileSystem[currentFolder] || [])[selectedIndex]);
      return;
    }
    selectedIndex = -1;
    renderRows(fileSystem[currentFolder] || []);
    renderDetails(null);
    showContextMenu(event);
  });

  container.addEventListener('dblclick', event => {
    const row = event.target.closest('[data-item-index]');
    if (row) openItem((fileSystem[currentFolder] || [])[Number(row.dataset.itemIndex)]);
  });
  container.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || !event.target.matches('[data-item-index]')) return;
    openItem((fileSystem[currentFolder] || [])[Number(event.target.dataset.itemIndex)]);
  });
  container.addEventListener('input', event => {
    if (!event.target.matches('.files-search')) return;
    selectedIndex = -1;
    renderRows(fileSystem[currentFolder] || []);
    renderDetails(null);
  });

  render();
  return container;
}

export function createNotesAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app notes-app';
  container.innerHTML = `
    <header class="system-app-heading"><div><span>ON THIS DEVICE</span><h2>Notes</h2></div><span class="notes-save-state" role="status">Saved locally</span></header>
    <label class="visually-hidden" for="desktop-note">Your note</label>
    <textarea id="desktop-note" placeholder="Write a note..."></textarea>
    <footer><span>Notes are stored in this browser only.</span><button type="button" class="settings-secondary" data-clear-note>Clear note</button></footer>
  `;
  const editor = container.querySelector('#desktop-note');
  const saveState = container.querySelector('.notes-save-state');
  try {
    editor.value = getSavedNote();
  } catch (error) {
    saveState.textContent = `Could not load: ${error.message}`;
  }
  editor.addEventListener('input', () => {
    try {
      localStorage.setItem(NOTES_KEY, editor.value);
      saveState.textContent = 'Saved locally';
    } catch (error) {
      saveState.textContent = `Could not save: ${error.message}`;
    }
  });
  container.querySelector('[data-clear-note]').addEventListener('click', () => {
    editor.value = '';
    editor.dispatchEvent(new Event('input'));
    editor.focus();
  });
  return container;
}

export function createCalendarAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app calendar-app';
  const storageKey = 'aditya-calendar-events';
  const today = new Date();
  let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  let events = [];
  let statusMessage = '';

  const escapeText = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const dateKey = date => [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-');
  const dayEvents = date => events.filter(event => event.date === dateKey(date));

  try {
    const savedEvents = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(savedEvents)) {
      events = savedEvents.filter(event => (
        event
        && typeof event.id === 'string'
        && typeof event.title === 'string'
        && event.title.trim()
        && /^\d{4}-\d{2}-\d{2}$/.test(event.date)
        && (typeof event.time === 'string' || event.time === '')
      ));
    }
  } catch (error) {
    statusMessage = `Could not load saved events: ${error.message}`;
  }

  const render = () => {
    const monthName = visibleMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    const monthStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
    const gridStart = new Date(monthStart);
    gridStart.setDate(gridStart.getDate() - gridStart.getDay());
    const cells = Array.from({ length: 42 }, (_, index) => {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + index);
      const key = dateKey(date);
      const matchingEvents = dayEvents(date);
      const classes = [
        date.getMonth() !== visibleMonth.getMonth() ? 'is-outside' : '',
        key === dateKey(today) ? 'is-today' : '',
        key === dateKey(selectedDate) ? 'is-selected' : ''
      ].filter(Boolean).join(' ');
      return `
        <button type="button" class="calendar-day ${classes}" data-calendar-date="${key}" aria-pressed="${key === dateKey(selectedDate)}" aria-label="${date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}${matchingEvents.length ? `, ${matchingEvents.length} event${matchingEvents.length === 1 ? '' : 's'}` : ''}">
          <span class="calendar-day-number">${date.getDate()}</span>
          ${matchingEvents.slice(0, 2).map(event => `<span class="calendar-event-chip">${escapeText(event.title)}</span>`).join('')}
          ${matchingEvents.length > 2 ? `<span class="calendar-event-overflow">+${matchingEvents.length - 2} more</span>` : ''}
          ${matchingEvents.length ? '<i class="calendar-event-dot" aria-hidden="true"></i>' : ''}
        </button>
      `;
    }).join('');
    const selectedEvents = dayEvents(selectedDate);
    const selectedLabel = selectedDate.toLocaleDateString(undefined, {
      weekday: 'long', month: 'long', day: 'numeric'
    });

    container.innerHTML = `
      <div class="calendar-shell">
        <aside class="calendar-sidebar">
          <div class="calendar-brand"><span class="calendar-brand-mark" aria-hidden="true">31</span><div><strong>Calendar</strong><small>PERSONAL WORKSPACE</small></div></div>
          <button type="button" class="calendar-today-button" data-calendar-today><span aria-hidden="true">⌖</span> Today</button>
          <section class="calendar-mini">
            <header><strong>${monthName}</strong><div><button type="button" data-calendar-month="-1" aria-label="Previous month">‹</button><button type="button" data-calendar-month="1" aria-label="Next month">›</button></div></header>
            <div class="calendar-mini-grid">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => `<span>${day}</span>`).join('')}</div>
            <div class="calendar-mini-grid calendar-mini-days">${Array.from({ length: 42 }, (_, index) => {
              const date = new Date(gridStart);
              date.setDate(gridStart.getDate() + index);
              const key = dateKey(date);
              return `<button type="button" data-calendar-date="${key}" class="${date.getMonth() !== visibleMonth.getMonth() ? 'is-outside' : ''} ${key === dateKey(today) ? 'is-today' : ''} ${key === dateKey(selectedDate) ? 'is-selected' : ''}" aria-label="${date.toLocaleDateString()}">${date.getDate()}${dayEvents(date).length ? '<i></i>' : ''}</button>`;
            }).join('')}</div>
          </section>
          <div class="calendar-sidebar-section"><span>MY CALENDARS</span><div><i></i><strong>Personal</strong></div><small>Events are stored in this browser.</small></div>
        </aside>
        <main class="calendar-main">
          <header class="calendar-toolbar">
            <div><span>MONTH VIEW</span><h2>${monthName}</h2></div>
            <div class="calendar-toolbar-actions">
              <button type="button" class="calendar-today-button" data-calendar-today>Today</button>
              <div class="calendar-month-controls"><button type="button" data-calendar-month="-1" aria-label="Previous month">‹</button><button type="button" data-calendar-month="1" aria-label="Next month">›</button></div>
            </div>
          </header>
          <div class="calendar-content">
            <section class="calendar-month-panel" aria-label="${monthName}">
              <div class="calendar-weekday-header">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => `<span>${day}</span>`).join('')}</div>
              <div class="calendar-month-grid">${cells}</div>
            </section>
            <aside class="calendar-agenda">
              <div class="calendar-agenda-heading"><span>AGENDA</span><h3>${selectedLabel}</h3></div>
              <div class="calendar-agenda-list">
                ${selectedEvents.length
                  ? selectedEvents.map(event => `<article class="calendar-agenda-event"><span>${event.time ? escapeText(event.time) : 'All day'}</span><strong>${escapeText(event.title)}</strong><button type="button" data-delete-event="${escapeText(event.id)}" aria-label="Remove ${escapeText(event.title)}">×</button></article>`).join('')
                  : '<p class="calendar-empty-agenda">Nothing scheduled. Add an event for this day.</p>'}
              </div>
              <form class="calendar-event-form">
                <label for="calendar-event-title">New event</label>
                <input id="calendar-event-title" name="title" type="text" maxlength="80" placeholder="Add a title" required />
                <div><input name="time" type="time" aria-label="Event time" /><button type="submit" aria-label="Add event">＋</button></div>
              </form>
            </aside>
          </div>
          <footer class="calendar-status" role="status" aria-live="polite">${escapeText(statusMessage || `${events.length} event${events.length === 1 ? '' : 's'} saved locally.`)}</footer>
        </main>
      </div>
    `;

    container.querySelectorAll('[data-calendar-month]').forEach(button => {
      button.addEventListener('click', () => {
        const nextYear = visibleMonth.getFullYear();
        const nextMonth = visibleMonth.getMonth() + Number(button.dataset.calendarMonth);
        const lastDay = new Date(nextYear, nextMonth + 1, 0).getDate();
        visibleMonth = new Date(nextYear, nextMonth, 1);
        selectedDate = new Date(nextYear, nextMonth, Math.min(selectedDate.getDate(), lastDay));
        render();
      });
    });
    container.querySelectorAll('[data-calendar-today]').forEach(button => {
      button.addEventListener('click', () => {
        selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        render();
      });
    });
    container.querySelectorAll('[data-calendar-date]').forEach(button => {
      button.addEventListener('click', () => {
        const [year, month, day] = button.dataset.calendarDate.split('-').map(Number);
        selectedDate = new Date(year, month - 1, day);
        visibleMonth = new Date(year, month - 1, 1);
        render();
      });
    });
    container.querySelector('.calendar-event-form').addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      const titleField = form.elements.namedItem('title');
      const timeField = form.elements.namedItem('time');
      const title = titleField.value.trim();
      if (!title) return;
      events.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        date: dateKey(selectedDate),
        title,
        time: timeField.value
      });
      try {
        localStorage.setItem(storageKey, JSON.stringify(events));
        statusMessage = 'Event saved locally.';
      } catch (error) {
        events.pop();
        statusMessage = `Could not save this event: ${error.message}`;
      }
      render();
    });
    container.querySelectorAll('[data-delete-event]').forEach(button => {
      button.addEventListener('click', () => {
        const nextEvents = events.filter(event => event.id !== button.dataset.deleteEvent);
        try {
          localStorage.setItem(storageKey, JSON.stringify(nextEvents));
          events = nextEvents;
          statusMessage = 'Event removed.';
        } catch (error) {
          statusMessage = `Could not remove this event: ${error.message}`;
        }
        render();
      });
    });
  };
  render();
  return container;
}

export function createCalculatorAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app calculator-app';
  container.innerHTML = `
    <div class="calculator-shell">
      <header class="calculator-header"><div><span>CALCULATOR</span><h2>Standard</h2></div><button type="button" data-calculator-history aria-expanded="false">History</button></header>
      <div class="calculator-expression" aria-live="polite"></div>
      <output class="calculator-display" aria-live="polite">0</output>
      <div class="calculator-memory">
        ${['MC', 'MR', 'M+', 'M-', 'MS'].map(key => `<button type="button" data-key="${key}">${key}</button>`).join('')}
      </div>
      <div class="calculator-keys">
        ${[
          ['%', '%'], ['CE', 'CE'], ['C', 'C'], ['backspace', '⌫'],
          ['reciprocal', '1/x'], ['square', 'x²'], ['sqrt', '√x'], ['÷', '÷'],
          ['7', '7'], ['8', '8'], ['9', '9'], ['×', '×'],
          ['4', '4'], ['5', '5'], ['6', '6'], ['−', '−'],
          ['1', '1'], ['2', '2'], ['3', '3'], ['+', '+'],
          ['sign', '±'], ['0', '0'], ['.', '.'], ['=', '=']
        ].map(([key, label]) => `<button type="button" data-key="${key}" class="${['÷', '×', '−', '+', '='].includes(key) ? 'is-operation' : ''}" aria-label="${key === 'backspace' ? 'Backspace' : label}">${label}</button>`).join('')}
      </div>
      <aside class="calculator-history" hidden><h3>History</h3><div class="calculator-history-list"><p>No history yet.</p></div></aside>
    </div>
  `;
  let current = '0';
  let stored = null;
  let operation = null;
  let replaceCurrent = false;
  let expression = '';
  let memory = 0;
  const history = [];
  const display = container.querySelector('.calculator-display');
  const expressionDisplay = container.querySelector('.calculator-expression');
  const historyPanel = container.querySelector('.calculator-history');
  const historyList = container.querySelector('.calculator-history-list');

  const formatNumber = value => Number.isFinite(value)
    ? String(Number(value.toPrecision(10)))
    : 'Error';
  const calculate = (left, right, operator) => ({
    '+': left + right,
    '−': left - right,
    '×': left * right,
    '÷': right === 0 ? NaN : left / right
  })[operator];
  const updateDisplay = () => {
    display.textContent = current;
    expressionDisplay.textContent = expression || (operation && stored !== null ? `${stored} ${operation}` : '');
    historyList.innerHTML = history.length
      ? history.map(item => `<button type="button" data-history-value="${item.result}"><span>${item.expression}</span><strong>${item.result}</strong></button>`).reverse().join('')
      : '<p>No history yet.</p>';
  };

  const press = key => {
    if (/^\d$/.test(key)) {
      if (replaceCurrent) expression = '';
      current = replaceCurrent || current === '0' ? key : current + key;
      replaceCurrent = false;
    } else if (key === '.') {
      if (replaceCurrent) {
        current = '0';
        expression = '';
      }
      if (!current.includes('.')) current += '.';
      replaceCurrent = false;
    } else if (key === 'C') {
      current = '0'; stored = null; operation = null; replaceCurrent = false;
      expression = '';
    } else if (key === 'CE') {
      current = '0'; replaceCurrent = false;
    } else if (key === 'backspace') {
      if (!replaceCurrent && current !== 'Error') current = current.length > 1 ? current.slice(0, -1) : '0';
    } else if (key === 'sign') {
      if (current !== 'Error') current = formatNumber(Number(current) * -1);
    } else if (key === '%') {
      if (current !== 'Error') current = formatNumber(Number(current) / 100);
    } else if (key === 'reciprocal') {
      current = current === 'Error' || Number(current) === 0 ? 'Error' : formatNumber(1 / Number(current));
      replaceCurrent = true;
    } else if (key === 'square') {
      current = current === 'Error' ? 'Error' : formatNumber(Number(current) ** 2);
      replaceCurrent = true;
    } else if (key === 'sqrt') {
      current = current === 'Error' || Number(current) < 0 ? 'Error' : formatNumber(Math.sqrt(Number(current)));
      replaceCurrent = true;
    } else if (key === 'MC') {
      memory = 0;
    } else if (key === 'MR') {
      current = formatNumber(memory);
      replaceCurrent = true;
    } else if (key === 'M+' || key === 'M-' || key === 'MS') {
      if (current !== 'Error') {
        if (key === 'MS') memory = Number(current);
        if (key === 'M+') memory += Number(current);
        if (key === 'M-') memory -= Number(current);
      }
    } else if (key === '=') {
      if (operation && stored !== null && current !== 'Error') {
        const left = stored;
        const right = Number(current);
        const result = calculate(left, right, operation);
        const before = `${left} ${operation} ${right}`;
        current = formatNumber(result);
        expression = `${before} =`;
        if (current !== 'Error') history.push({ expression: before, result: current });
        stored = null; operation = null; replaceCurrent = true;
      }
    } else if (['+', '−', '×', '÷'].includes(key)) {
      if (operation && stored !== null && !replaceCurrent && current !== 'Error') {
        const left = stored;
        const right = Number(current);
        const before = `${left} ${operation} ${right}`;
        current = formatNumber(calculate(left, right, operation));
        if (current !== 'Error') history.push({ expression: before, result: current });
      }
      if (current === 'Error') current = '0';
      stored = Number(current);
      operation = key;
      expression = '';
      replaceCurrent = true;
    }
    updateDisplay();
  };

  container.addEventListener('click', event => {
    const keyButton = event.target.closest('[data-key]');
    if (keyButton) {
      press(keyButton.dataset.key);
      return;
    }
    if (event.target.closest('[data-calculator-history]')) {
      historyPanel.hidden = !historyPanel.hidden;
      event.target.closest('[data-calculator-history]').setAttribute('aria-expanded', String(!historyPanel.hidden));
      return;
    }
    const historyButton = event.target.closest('[data-history-value]');
    if (historyButton) {
      current = historyButton.dataset.historyValue;
      replaceCurrent = true;
      updateDisplay();
    }
  });
  container.addEventListener('keydown', event => {
    const keys = {
      Enter: '=', '=': '=', Escape: 'C', Backspace: 'backspace',
      '*': '×', '/': '÷', '-': '−', '+': '+', '%': '%', '.': '.'
    };
    const key = keys[event.key] || (/^\d$/.test(event.key) ? event.key : '');
    if (!key) return;
    event.preventDefault();
    press(key);
  });
  updateDisplay();
  return container;
}

export function createBrowserAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app browser-app';
  container.innerHTML = `
    <header class="chrome-tab-strip">
      <div class="browser-wordmark" aria-label="Astra personal browser">
        <span class="browser-brand-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/></svg>
        </span>
        <span><strong>Astra</strong><small>PERSONAL WEB</small></span>
      </div>
      <div class="chrome-tabs" role="tablist" aria-label="Browser tabs"></div>
      <button type="button" class="chrome-new-tab" data-chrome-new-tab aria-label="New tab" title="New tab">+</button>
    </header>
    <nav class="chrome-toolbar" aria-label="Browser controls">
      <div class="chrome-navigation-controls">
        <button type="button" class="chrome-control" data-chrome-back aria-label="Back" title="Back" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7"/></svg></button>
        <button type="button" class="chrome-control" data-chrome-forward aria-label="Forward" title="Forward" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></button>
        <button type="button" class="chrome-control" data-chrome-reload aria-label="Reload" title="Reload"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 1-2.3-5.7L20 8"/><path d="M20 3v5h-5"/></svg></button>
        <button type="button" class="chrome-control" data-chrome-home aria-label="Home" title="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8M5 10v10h14V10m-9 10v-6h4v6"/></svg></button>
      </div>
      <form class="chrome-address-form">
        <span class="chrome-security-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg></span>
        <input type="text" data-chrome-address placeholder="Search Google or type a URL" aria-label="Search Google or type a URL" autocomplete="url" />
        <button type="button" data-chrome-external aria-label="Open in new browser tab" title="Open in browser tab" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h6v6m0-6-9 9"/><path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></button>
      </form>
    </nav>
    <div class="chrome-status" role="status" aria-live="polite">Astra · your personal space on the web.</div>
    <main class="chrome-view">
      <section class="chrome-home">
        <div class="chrome-home-brand">
          <span class="chrome-home-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/></svg>
          </span>
          <span><strong>ASTRA</strong><small>YOUR PERSONAL BROWSER</small></span>
        </div>
        <h2>Your web, in focus.</h2>
        <p>Search for something new or jump back into your day.</p>
        <form class="chrome-home-search">
          <span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg></span>
          <input type="text" data-chrome-home-search placeholder="Search Google or enter a website" aria-label="Search Google or enter a website" />
          <button type="submit" aria-label="Search"><svg viewBox="0 0 24 24"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></button>
        </form>
        <small class="chrome-home-footnote"><span></span>Paste a YouTube video link to play it in Astra; some sites still restrict embedding.</small>
      </section>
      <section class="chrome-blocked" hidden>
        <div class="chrome-blocked-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M13 5h6v6m0-6-9 9"/><path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></div>
        <span class="chrome-blocked-kicker">SITE RESTRICTION</span>
        <h2>This page can’t open inside Astra</h2>
        <p>This site blocks embedded viewing. Paste a YouTube video link to play supported videos here, or open this page in your system browser.</p>
        <button type="button" data-chrome-open-blocked>Open in system browser <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h6v6m0-6-9 9"/></svg></button>
      </section>
      <section class="chrome-youtube" hidden>
        <iframe title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </section>
      <iframe class="chrome-frame" title="Web page" sandbox="allow-forms allow-scripts" referrerpolicy="no-referrer" hidden></iframe>
    </main>
    <div class="chrome-context-menu" role="menu" aria-label="Browser actions" hidden></div>
  `;
  const tabList = container.querySelector('.chrome-tabs');
  const address = container.querySelector('[data-chrome-address]');
  const frame = container.querySelector('.chrome-frame');
  const youtubeFrame = container.querySelector('.chrome-youtube iframe');
  const home = container.querySelector('.chrome-home');
  const blockedPage = container.querySelector('.chrome-blocked');
  const youtubePage = container.querySelector('.chrome-youtube');
  const status = container.querySelector('.chrome-status');
  const backButton = container.querySelector('[data-chrome-back]');
  const forwardButton = container.querySelector('[data-chrome-forward]');
  const externalButton = container.querySelector('[data-chrome-external]');
  const contextMenu = container.querySelector('.chrome-context-menu');
  const tabs = [];
  let tabSequence = 0;
  let activeTabId = '';

  const getYouTubeVideoId = url => {
    const host = url.hostname.toLowerCase();
    let videoId = '';
    if (host === 'youtu.be' || host.endsWith('.youtu.be')) {
      videoId = url.pathname.split('/').filter(Boolean)[0] || '';
    } else if (host === 'youtube.com' || host.endsWith('.youtube.com')) {
      const pathMatch = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/);
      videoId = url.searchParams.get('v') || pathMatch?.[1] || '';
    }
    return /^[\w-]{11}$/.test(videoId) ? videoId : '';
  };
  const blockedFrameDomains = ['github.com', 'developer.mozilla.org', 'wikipedia.org', 'youtube.com', 'youtu.be'];
  const isKnownFrameBlockedHost = hostname => {
    const host = hostname.toLowerCase();
    return blockedFrameDomains.some(domain => host === domain || host.endsWith(`.${domain}`));
  };
  const isGoogleHost = hostname => {
    const host = hostname.toLowerCase();
    return host === 'google.com' || host === 'www.google.com';
  };
  const getFrameUrl = value => {
    const frameUrl = new URL(value);
    if (isGoogleHost(frameUrl.hostname)) frameUrl.searchParams.set('igu', '1');
    return frameUrl.href;
  };
  const activeTab = () => tabs.find(tab => tab.id === activeTabId);
  const closeTab = tab => {
    const index = tabs.indexOf(tab);
    tabs.splice(index, 1);
    if (!tabs.length) {
      createTab();
      return;
    }
    if (activeTabId === tab.id) activeTabId = tabs[Math.max(0, index - 1)].id;
    renderTabs();
    renderPage();
  };
  const renderTabs = () => {
    tabList.replaceChildren();
    tabs.forEach(tab => {
      const wrapper = document.createElement('div');
      wrapper.className = `chrome-tab ${tab.id === activeTabId ? 'is-active' : ''}`;
      const select = document.createElement('button');
      select.type = 'button';
      select.className = 'chrome-tab-select';
      select.setAttribute('role', 'tab');
      select.setAttribute('aria-selected', String(tab.id === activeTabId));
      const favicon = document.createElement('span');
      favicon.className = 'chrome-tab-favicon';
      favicon.setAttribute('aria-hidden', 'true');
      favicon.textContent = tab.url ? new URL(tab.url).hostname.replace(/^www\./, '').slice(0, 1).toUpperCase() : 'A';
      select.append(favicon, document.createTextNode(tab.title));
      select.addEventListener('click', () => {
        activeTabId = tab.id;
        renderTabs();
        renderPage();
      });
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'chrome-tab-close';
      close.setAttribute('aria-label', `Close ${tab.title}`);
      close.textContent = '×';
      close.addEventListener('click', () => closeTab(tab));
      wrapper.append(select, close);
      tabList.appendChild(wrapper);
    });
  };
  const renderPage = () => {
    const tab = activeTab();
    if (!tab) return;
    const hasPage = Boolean(tab.url);
    const youtubeVideoId = hasPage ? getYouTubeVideoId(new URL(tab.url)) : '';
    const isYouTubeVideo = Boolean(youtubeVideoId);
    address.value = tab.url;
    const sandbox = ['allow-forms', 'allow-scripts'];
    if (hasPage && isGoogleHost(new URL(tab.url).hostname)) sandbox.push('allow-same-origin');
    frame.setAttribute('sandbox', sandbox.join(' '));
    frame.hidden = !hasPage || tab.blocked || isYouTubeVideo;
    home.hidden = hasPage;
    blockedPage.hidden = !tab.blocked;
    youtubePage.hidden = !isYouTubeVideo;
    backButton.disabled = tab.historyIndex <= 0;
    forwardButton.disabled = tab.historyIndex < 0 || tab.historyIndex >= tab.history.length - 1;
    externalButton.disabled = !hasPage;
    if (isYouTubeVideo) {
      frame.removeAttribute('src');
      delete frame.dataset.url;
      const embedUrl = `https://www.youtube.com/embed/${youtubeVideoId}`;
      if (youtubeFrame.dataset.url !== embedUrl) {
        youtubeFrame.dataset.url = embedUrl;
        youtubeFrame.src = embedUrl;
      }
      status.textContent = 'YouTube player ready. Some videos restrict embedded playback.';
    } else {
      youtubeFrame.removeAttribute('src');
      delete youtubeFrame.dataset.url;
      if (hasPage && !tab.blocked) {
        const frameUrl = getFrameUrl(tab.url);
        if (frame.dataset.url !== frameUrl) {
          frame.dataset.url = frameUrl;
          frame.src = frameUrl;
        }
        status.textContent = 'Google Search and embeddable sites display here. Some sites block iframe viewing.';
      } else {
        frame.removeAttribute('src');
        delete frame.dataset.url;
        status.textContent = tab.blocked
          ? 'This site blocks embedded viewing. Open it externally to leave the OS.'
          : 'Astra · search Google or enter a website address.';
      }
    }
  };
  const navigate = value => {
    const entered = value.trim();
    if (!entered) return;
    let candidate = entered;
    const isSearch = /\s/.test(candidate) || !candidate.includes('.');
    if (!/^[a-z][a-z\d+.-]*:/i.test(candidate)) {
      candidate = isSearch
        ? `https://www.google.com/search?q=${encodeURIComponent(candidate)}`
        : `https://${candidate}`;
    }

    let url;
    try {
      url = new URL(candidate);
    } catch {
      status.textContent = 'Enter a valid web address or search phrase.';
      return;
    }
    if (!['http:', 'https:'].includes(url.protocol)) {
      status.textContent = 'Only HTTP and HTTPS web addresses are supported.';
      return;
    }
    const tab = activeTab();
    if (!tab) return;
    tab.url = url.href;
    tab.title = url.hostname.replace(/^www\./, '') || 'New tab';
    tab.blocked = isKnownFrameBlockedHost(url.hostname) && !getYouTubeVideoId(url);
    tab.history = tab.history.slice(0, tab.historyIndex + 1);
    tab.history.push(tab.url);
    tab.historyIndex = tab.history.length - 1;
    renderTabs();
    renderPage();
  };
  const moveHistory = offset => {
    const tab = activeTab();
    if (!tab) return;
    const nextIndex = tab.historyIndex + offset;
    if (nextIndex < 0 || nextIndex >= tab.history.length) return;
    tab.historyIndex = nextIndex;
    tab.url = tab.history[nextIndex];
    tab.title = new URL(tab.url).hostname.replace(/^www\./, '') || 'New tab';
    const url = new URL(tab.url);
    tab.blocked = isKnownFrameBlockedHost(url.hostname) && !getYouTubeVideoId(url);
    renderTabs();
    renderPage();
  };
  const createTab = initialUrl => {
    const tab = { id: `chrome-tab-${++tabSequence}`, title: 'New tab', url: '', blocked: false, history: [], historyIndex: -1 };
    tabs.push(tab);
    activeTabId = tab.id;
    renderTabs();
    if (initialUrl) {
      navigate(initialUrl);
    } else {
      renderPage();
      address.focus();
    }
  };

  const hideContextMenu = () => {
    contextMenu.hidden = true;
  };
  const showContextMenu = event => {
    const tab = activeTab();
    const actions = [
      { action: 'back', label: 'Back', disabled: !tab || tab.historyIndex <= 0 },
      { action: 'forward', label: 'Forward', disabled: !tab || tab.historyIndex < 0 || tab.historyIndex >= tab.history.length - 1 },
      { action: 'reload', label: 'Reload page', disabled: !tab?.url },
      { action: 'new-tab', label: 'New tab' },
      { action: 'copy-address', label: 'Copy page address', disabled: !tab?.url },
      { action: 'open-external', label: 'Open in system browser', disabled: !tab?.url }
    ];
    contextMenu.replaceChildren();
    actions.forEach(({ action, label, disabled }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('role', 'menuitem');
      button.dataset.browserContextAction = action;
      button.disabled = Boolean(disabled);
      button.textContent = label;
      contextMenu.appendChild(button);
    });
    const bounds = container.getBoundingClientRect();
    contextMenu.style.left = `${Math.max(4, Math.min(event.clientX - bounds.left, bounds.width - 220))}px`;
    contextMenu.style.top = `${Math.max(4, Math.min(event.clientY - bounds.top, bounds.height - actions.length * 36 - 8))}px`;
    contextMenu.hidden = false;
    contextMenu.querySelector('button:not(:disabled)')?.focus();
  };
  container.addEventListener('contextmenu', event => {
    event.preventDefault();
    event.stopPropagation();
    showContextMenu(event);
  });
  contextMenu.addEventListener('click', event => {
    const action = event.target.closest('[data-browser-context-action]')?.dataset.browserContextAction;
    if (!action) return;
    const tab = activeTab();
    hideContextMenu();
    if (action === 'back') moveHistory(-1);
    if (action === 'forward') moveHistory(1);
    if (action === 'reload') container.querySelector('[data-chrome-reload]').click();
    if (action === 'new-tab') createTab();
    if (action === 'open-external' && tab?.url) window.open(tab.url, '_blank', 'noopener,noreferrer');
    if (action === 'copy-address' && tab?.url) {
      if (!navigator.clipboard?.writeText) {
        status.textContent = 'Clipboard access is unavailable in this browser.';
      } else {
        navigator.clipboard.writeText(tab.url).then(
          () => { status.textContent = 'Page address copied.'; },
          error => { status.textContent = `Could not copy page address: ${error.message}`; }
        );
      }
    }
  });
  container.addEventListener('click', event => {
    if (!contextMenu.contains(event.target)) hideContextMenu();
  });
  container.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !contextMenu.hidden) {
      hideContextMenu();
      event.preventDefault();
    }
  });

  container.querySelector('.chrome-address-form').addEventListener('submit', event => {
    event.preventDefault();
    navigate(address.value);
  });
  container.querySelector('.chrome-home-search').addEventListener('submit', event => {
    event.preventDefault();
    navigate(container.querySelector('[data-chrome-home-search]').value);
  });
  container.querySelector('[data-chrome-new-tab]').addEventListener('click', createTab);
  backButton.addEventListener('click', () => moveHistory(-1));
  forwardButton.addEventListener('click', () => moveHistory(1));
  container.querySelector('[data-chrome-reload]').addEventListener('click', () => {
    const tab = activeTab();
    if (tab && tab.url) {
      frame.dataset.url = '';
      youtubeFrame.dataset.url = '';
      renderPage();
    }
  });
  container.querySelector('[data-chrome-home]').addEventListener('click', () => {
    const tab = activeTab();
    if (!tab) return;
    tab.url = '';
    tab.title = 'New tab';
    tab.blocked = false;
    tab.history = [];
    tab.historyIndex = -1;
    renderTabs();
    renderPage();
  });
  externalButton.addEventListener('click', () => {
    const tab = activeTab();
    if (tab && tab.url) window.open(tab.url, '_blank', 'noopener,noreferrer');
  });
  container.querySelector('[data-chrome-open-blocked]').addEventListener('click', () => {
    const tab = activeTab();
    if (tab && tab.url) window.open(tab.url, '_blank', 'noopener,noreferrer');
  });
  container.addEventListener('keydown', event => {
    if (!event.ctrlKey && !event.metaKey) return;
    const key = event.key.toLowerCase();
    if (key === 'l') {
      event.preventDefault();
      address.focus();
      address.select();
    } else if (key === 't') {
      event.preventDefault();
      createTab();
    } else if (key === 'w') {
      event.preventDefault();
      const tab = activeTab();
      if (tab) closeTab(tab);
    }
  });
  frame.addEventListener('load', () => {
    const tab = activeTab();
    if (tab && tab.url && !tab.blocked && !getYouTubeVideoId(new URL(tab.url))) {
      status.textContent = 'Page loaded if embeddable. If blank, use ↗ to open it in a browser tab.';
    }
  });
  createTab();
  return container;
}

export function createMediaPlayerAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app media-player-app';
  container.innerHTML = `
    <header class="media-toolbar">
      <div class="media-brand"><span class="media-brand-mark" aria-hidden="true">▶</span><div><strong>DLC Player</strong><small>LOCAL LIBRARY</small></div></div>
      <label class="media-open-button">Open files<input type="file" accept="audio/*,video/*" multiple /></label>
    </header>
    <div class="media-workspace">
      <aside class="media-playlist">
        <header><span>PLAY QUEUE</span><strong data-media-count>0</strong></header>
        <div class="media-playlist-items"><div class="media-playlist-empty">Your queue is empty.<br />Open an audio or video file to get started.</div></div>
      </aside>
      <main class="media-player-main">
        <section class="media-player-stage">
          <div class="media-player-empty"><span aria-hidden="true">▶</span><strong>Ready when you are</strong><small>Choose local audio or video to play.</small></div>
          <div class="media-player-element" hidden>
            <div class="media-audio-art" hidden><span aria-hidden="true">♫</span><strong></strong><small>Audio file · stored on this device</small></div>
            <video controls preload="metadata" hidden></video>
            <audio controls preload="metadata" hidden></audio>
          </div>
        </section>
        <footer class="media-now-playing"><span class="media-file-name">Nothing playing</span><div><button type="button" data-media-step="-1" aria-label="Previous track" disabled>‹</button><button type="button" data-media-step="1" aria-label="Next track" disabled>›</button></div></footer>
      </main>
    </div>
    <footer class="media-player-footer"><span>Files stay on this device and are never uploaded.</span><span class="media-player-status" role="status" aria-live="polite">Ready</span></footer>
  `;
  const picker = container.querySelector('input[type="file"]');
  const mediaHost = container.querySelector('.media-player-element');
  const emptyState = container.querySelector('.media-player-empty');
  const audioArt = container.querySelector('.media-audio-art');
  const video = container.querySelector('video');
  const audio = container.querySelector('audio');
  const playlist = container.querySelector('.media-playlist-items');
  const count = container.querySelector('[data-media-count]');
  const fileName = container.querySelector('.media-file-name');
  const status = container.querySelector('.media-player-status');
  const stepButtons = container.querySelectorAll('[data-media-step]');
  let tracks = [];
  let currentIndex = -1;

  const formatSize = bytes => bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  const renderPlaylist = () => {
    count.textContent = String(tracks.length);
    playlist.replaceChildren();
    if (!tracks.length) {
      const empty = document.createElement('div');
      empty.className = 'media-playlist-empty';
      empty.innerHTML = 'Your queue is empty.<br />Open an audio or video file to get started.';
      playlist.appendChild(empty);
      return;
    }
    tracks.forEach((track, index) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = `media-track ${index === currentIndex ? 'is-current' : ''}`;
      item.setAttribute('aria-current', String(index === currentIndex));
      const mark = document.createElement('span');
      mark.className = 'media-track-mark';
      mark.textContent = track.file.type.startsWith('video/') ? '▣' : '♫';
      const details = document.createElement('span');
      details.className = 'media-track-details';
      const title = document.createElement('strong');
      title.textContent = track.file.name;
      const meta = document.createElement('small');
      meta.textContent = formatSize(track.file.size);
      details.append(title, meta);
      item.append(mark, details);
      item.addEventListener('click', () => selectTrack(index));
      playlist.appendChild(item);
    });
  };
  const selectTrack = (index, shouldPlay = false) => {
    if (index < 0 || index >= tracks.length) return;
    video.pause();
    audio.pause();
    currentIndex = index;
    const track = tracks[index];
    const isVideo = track.file.type.startsWith('video/');
    const isAudio = track.file.type.startsWith('audio/');
    video.hidden = !isVideo;
    audio.hidden = !isAudio;
    audioArt.hidden = !isAudio;
    emptyState.hidden = true;
    mediaHost.hidden = false;
    const player = isVideo ? video : audio;
    player.src = track.url;
    player.load();
    audioArt.querySelector('strong').textContent = track.file.name;
    fileName.textContent = track.file.name;
    status.textContent = 'Ready to play';
    stepButtons.forEach(button => { button.disabled = tracks.length < 2; });
    renderPlaylist();
    if (shouldPlay) player.play().catch(error => {
      status.textContent = `Playback could not start: ${error.message}`;
    });
  };
  const loadFiles = files => {
    const validFiles = files.filter(file => file.type.startsWith('audio/') || file.type.startsWith('video/'));
    if (!validFiles.length) {
      status.textContent = 'Choose a supported audio or video file.';
      return;
    }
    tracks.forEach(track => URL.revokeObjectURL(track.url));
    tracks = validFiles.map(file => ({ file, url: URL.createObjectURL(file) }));
    currentIndex = -1;
    renderPlaylist();
    selectTrack(0);
    status.textContent = validFiles.length === files.length
      ? `${validFiles.length} file${validFiles.length === 1 ? '' : 's'} added to the queue.`
      : `${validFiles.length} supported file${validFiles.length === 1 ? '' : 's'} added; unsupported files were skipped.`;
  };

  picker.addEventListener('change', () => {
    loadFiles([...picker.files]);
  });
  stepButtons.forEach(button => button.addEventListener('click', () => {
    const offset = Number(button.dataset.mediaStep);
    const next = (currentIndex + offset + tracks.length) % tracks.length;
    selectTrack(next, true);
  }));
  [audio, video].forEach(player => {
    player.addEventListener('ended', () => {
      if (currentIndex < tracks.length - 1) selectTrack(currentIndex + 1, true);
    });
    player.addEventListener('error', () => {
      if (currentIndex >= 0) status.textContent = 'This file could not be played by the browser.';
    });
  });
  return container;
}

export function createPhotosAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app photos-app';
  container.innerHTML = `
    <header class="photos-toolbar">
      <div class="photos-brand"><span class="photos-brand-mark" aria-hidden="true">▧</span><div><strong>Photos</strong><small>LOCAL LIBRARY</small></div></div>
      <div class="photos-toolbar-actions"><button type="button" data-photo-remove disabled>Remove</button><label class="photos-open-button">Import photos<input type="file" accept="image/*" multiple /></label></div>
    </header>
    <div class="photos-workspace">
      <aside class="photos-sidebar">
        <span class="photos-section-label">COLLECTION</span>
        <button type="button" class="photos-library-current"><span aria-hidden="true">▧</span> Recent photos <strong data-photo-count>0</strong></button>
        <div class="photos-thumbnail-list"><p class="photos-library-empty">Import images to build your local collection.</p></div>
      </aside>
      <main class="photos-main">
        <div class="photos-empty"><span aria-hidden="true">▧</span><strong>Your photos, in one place</strong><small>Import images from this device to preview and browse them.</small><label class="photos-empty-import">Choose photos<input type="file" accept="image/*" multiple /></label></div>
        <figure class="photos-image-preview" hidden><img alt="" /><figcaption></figcaption></figure>
        <div class="photos-viewer-controls">
          <button type="button" data-photo-step="-1" aria-label="Previous photo" disabled>‹</button>
          <span data-photo-position>0 photos</span>
          <button type="button" data-photo-step="1" aria-label="Next photo" disabled>›</button>
          <span class="photos-control-divider"></span>
          <button type="button" data-photo-zoom="-10" aria-label="Zoom out" disabled>−</button>
          <span data-photo-zoom-label>100%</span>
          <button type="button" data-photo-zoom="10" aria-label="Zoom in" disabled>＋</button>
          <button type="button" data-photo-fit disabled>Fit</button>
        </div>
      </main>
      <aside class="photos-details"><span class="photos-section-label">DETAILS</span><strong data-photo-name>No photo selected</strong><dl><div><dt>Dimensions</dt><dd data-photo-dimensions>—</dd></div><div><dt>File size</dt><dd data-photo-size>—</dd></div><div><dt>Format</dt><dd data-photo-format>—</dd></div></dl></aside>
    </div>
    <footer class="photos-status" role="status" aria-live="polite">Photos stay on this device and are never uploaded.</footer>
  `;
  const pickers = container.querySelectorAll('input[type="file"]');
  const thumbnailList = container.querySelector('.photos-thumbnail-list');
  const emptyState = container.querySelector('.photos-empty');
  const preview = container.querySelector('.photos-image-preview');
  const image = preview.querySelector('img');
  const caption = preview.querySelector('figcaption');
  const status = container.querySelector('.photos-status');
  const photoCount = container.querySelector('[data-photo-count]');
  const photoPosition = container.querySelector('[data-photo-position]');
  const photoName = container.querySelector('[data-photo-name]');
  const photoDimensions = container.querySelector('[data-photo-dimensions]');
  const photoSize = container.querySelector('[data-photo-size]');
  const photoFormat = container.querySelector('[data-photo-format]');
  const removeButton = container.querySelector('[data-photo-remove]');
  const controlButtons = container.querySelectorAll('[data-photo-step], [data-photo-zoom], [data-photo-fit]');
  const photoStepButtons = container.querySelectorAll('[data-photo-step]');
  let photos = [];
  let currentIndex = -1;
  let zoom = 100;

  const formatSize = bytes => bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  const renderThumbnails = () => {
    thumbnailList.replaceChildren();
    photoCount.textContent = String(photos.length);
    if (!photos.length) {
      const empty = document.createElement('p');
      empty.className = 'photos-library-empty';
      empty.textContent = 'Import images to build your local collection.';
      thumbnailList.appendChild(empty);
      return;
    }
    photos.forEach((photo, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `photos-thumbnail ${index === currentIndex ? 'is-current' : ''}`;
      button.setAttribute('aria-label', photo.file.name);
      button.setAttribute('aria-current', String(index === currentIndex));
      const thumbnail = document.createElement('img');
      thumbnail.src = photo.url;
      thumbnail.alt = '';
      button.appendChild(thumbnail);
      button.addEventListener('click', () => showPhoto(index));
      thumbnailList.appendChild(button);
    });
  };
  const showPhoto = index => {
    if (index < 0 || index >= photos.length) return;
    currentIndex = index;
    zoom = 100;
    const photo = photos[index];
    image.src = photo.url;
    image.alt = photo.file.name;
    image.style.transform = 'scale(1)';
    caption.textContent = photo.file.name;
    preview.hidden = false;
    emptyState.hidden = true;
    photoName.textContent = photo.file.name;
    photoDimensions.textContent = 'Loading…';
    photoSize.textContent = formatSize(photo.file.size);
    photoFormat.textContent = photo.file.type.split('/')[1]?.toUpperCase() || 'IMAGE';
    photoPosition.textContent = `${index + 1} of ${photos.length}`;
    container.querySelector('[data-photo-zoom-label]').textContent = `${zoom}%`;
    removeButton.disabled = false;
    controlButtons.forEach(button => { button.disabled = false; });
    photoStepButtons.forEach(button => { button.disabled = photos.length < 2; });
    renderThumbnails();
  };
  image.addEventListener('load', () => {
    photoDimensions.textContent = `${image.naturalWidth} × ${image.naturalHeight}`;
  });

  pickers.forEach(picker => picker.addEventListener('change', () => {
    const selectedFiles = [...picker.files];
    const validFiles = selectedFiles.filter(file => file.type.startsWith('image/'));
    if (!validFiles.length) {
      status.textContent = 'Choose one or more image files.';
      return;
    }
    photos.forEach(photo => URL.revokeObjectURL(photo.url));
    photos = validFiles.map(file => ({ file, url: URL.createObjectURL(file) }));
    status.textContent = validFiles.length === selectedFiles.length
      ? `${photos.length} photo${photos.length === 1 ? '' : 's'} loaded locally.`
      : `${photos.length} image${photos.length === 1 ? '' : 's'} loaded; unsupported files were skipped.`;
    renderThumbnails();
    showPhoto(0);
  }));
  container.querySelectorAll('[data-photo-step]').forEach(button => button.addEventListener('click', () => {
    const next = (currentIndex + Number(button.dataset.photoStep) + photos.length) % photos.length;
    showPhoto(next);
  }));
  container.querySelectorAll('[data-photo-zoom]').forEach(button => button.addEventListener('click', () => {
    zoom = Math.max(50, Math.min(200, zoom + Number(button.dataset.photoZoom)));
    image.style.transform = `scale(${zoom / 100})`;
    container.querySelector('[data-photo-zoom-label]').textContent = `${zoom}%`;
  }));
  container.querySelector('[data-photo-fit]').addEventListener('click', () => {
    zoom = 100;
    image.style.transform = 'scale(1)';
    container.querySelector('[data-photo-zoom-label]').textContent = '100%';
  });
  removeButton.addEventListener('click', () => {
    if (currentIndex < 0) return;
    URL.revokeObjectURL(photos[currentIndex].url);
    photos.splice(currentIndex, 1);
    if (!photos.length) {
      currentIndex = -1;
      preview.hidden = true;
      emptyState.hidden = false;
      photoName.textContent = 'No photo selected';
      photoDimensions.textContent = '—';
      photoSize.textContent = '—';
      photoFormat.textContent = '—';
      photoPosition.textContent = '0 photos';
      removeButton.disabled = true;
      controlButtons.forEach(button => { button.disabled = true; });
      status.textContent = 'Photo removed from this session.';
      renderThumbnails();
      return;
    }
    showPhoto(Math.min(currentIndex, photos.length - 1));
    status.textContent = 'Photo removed from this session.';
  });
  renderThumbnails();
  return container;
}
