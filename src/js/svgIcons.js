const icon = content => `
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    ${content}
  </svg>
`;

export const SVG_ICONS = {
  terminal: icon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>'),
  projects: icon('<path d="M3 7.5h7l2 2H21v9.2a1.3 1.3 0 0 1-1.3 1.3H4.3A1.3 1.3 0 0 1 3 18.7z"/><path d="M3 9.5h18"/>'),
  resume: icon('<path d="M6 3.8h8l4 4v12.4H6z"/><path d="M14 4v4h4M9 12h6m-6 3h6m-6 3h4"/>'),
  skills: icon('<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>'),
  contact: icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'),
  settings: icon('<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8H16l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.7Z"/>'),
  files: icon('<path d="M3 7.5h7l2 2H21v9.2a1.3 1.3 0 0 1-1.3 1.3H4.3A1.3 1.3 0 0 1 3 18.7z"/><path d="M3 9.5h18"/>'),
  notes: icon('<path d="M6 3.5h12v17H6z"/><path d="M9 8h6m-6 4h6m-6 4h4"/>'),
  calendar: icon('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 4h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>'),
  calculator: icon('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8v3H8zm0 7h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01M16 17h.01"/>'),
  browser: icon('<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/>'),
  media: icon('<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>'),
  photos: icon('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m4 17 5-4 3 2 3-4 5 6"/>'),
  reload: icon('<path d="M20 7v5h-5"/><path d="M20 12a8 8 0 1 1-2.3-5.7L20 9"/>'),
  pin: icon('<path d="m16 3 5 5-4 1-4 4-1 5-2-2-4 4-1-1 4-4-2-2 5-1 4-4z"/>')
};
