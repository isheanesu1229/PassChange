(() => {
  'use strict';

  const STORAGE_KEYS = {
    checked: 'passdir_checked_v1',
    theme: 'passdir_theme',
    tipsDismissed: 'passdir_tips_dismissed_v1',
  };

  const CATEGORIES = [
    'All',
    'Social',
    'Productivity',
    'Entertainment',
    'Finance & Shopping',
  ];

  // Original brand-colored inline SVG logos (24x24 viewBox).
  // Naturally dark marks (X, Apple, GitHub, Notion, etc.) adapt via CSS vars
  // so they stay crisp in both light and inverted dark mode.
  const ICONS = {
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><radialGradient id="ig-grad" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="5%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="90%" stop-color="#285aeb"/></radialGradient></defs><rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-grad)"/><rect x="5.5" y="5.5" width="13" height="13" rx="3.8" stroke="#FFFFFF" stroke-width="1.65"/><circle cx="12" cy="12" r="3.1" stroke="#FFFFFF" stroke-width="1.65"/><circle cx="15.9" cy="8.1" r="0.95" fill="#FFFFFF"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><g transform="translate(-0.7 -0.5)"><path fill="#25F4EE" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></g><g transform="translate(0.7 0.5)"><path fill="#FE2C55" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></g><path fill="currentColor" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>',
    snapchat:
      '<svg class="icon-badge" viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect width="40" height="40" fill="#FFFC00"/><g transform="translate(8 8)"><path fill="#FFFFFF" stroke="#000000" stroke-width="1.3" stroke-linejoin="round" d="M12 2.5c-3.15 0-5.45 2.2-5.45 5.45 0 .74.1 1.65.17 2.25-.28.14-.72.24-1.16.12-.36-.1-.7-.08-.92.18-.2.24-.22.63.06.92.34.35 1.15.63 1.76.82-.1.36-.62 1.78-2.25 2.72-.35.2-.44.57-.26.86.24.38.88.62 1.88.78.14.03.22.17.28.43.09.36.24.64.68.64.35 0 .79-.12 1.38-.12.75 0 1.29.27 1.97.72.73.48 1.57.96 2.86.96s2.13-.48 2.86-.96c.68-.45 1.22-.72 1.97-.72.59 0 1.03.12 1.38.12.44 0 .59-.28.68-.64.06-.26.14-.4.28-.43 1-.16 1.64-.4 1.88-.78.18-.29.09-.66-.26-.86-1.63-.94-2.15-2.36-2.25-2.72.61-.19 1.42-.47 1.76-.82.28-.29.26-.68.06-.92-.22-.26-.56-.28-.92-.18-.44.12-.88.02-1.16-.12.07-.6.17-1.51.17-2.25 0-3.25-2.3-5.45-5.45-5.45z"/></g></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    reddit:
      '<svg viewBox="0 0 24 24" fill="#FF4500" aria-hidden="true"><path d="M12 2a1.5 1.5 0 0 1 1.45 1.12l3.1.66A1.75 1.75 0 1 1 18.2 7a1.75 1.75 0 0 1-1.94-1.26l-2.55-.54-.72 3.36c1.98.12 3.74.74 5.01 1.68a2.35 2.35 0 0 1 3.78 1.87c0 .87-.48 1.63-1.18 2.04.04.26.06.52.06.79 0 3.74-3.87 6.76-8.66 6.76s-8.66-3.02-8.66-6.76c0-.27.02-.53.06-.79A2.35 2.35 0 0 1 2.22 12.1a2.35 2.35 0 0 1 3.78-1.86c1.27-.94 3.03-1.56 5.01-1.68l.89-4.14a.75.75 0 0 1 .1-.24V2zm-3.25 11.2a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zm6.5 0a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zm-6.12 4.35a.65.65 0 0 0-.08.92c.85 1 2.06 1.43 2.95 1.43s2.1-.43 2.95-1.43a.65.65 0 1 0-.99-.84c-.58.68-1.36.97-1.96.97s-1.38-.29-1.96-.97a.65.65 0 0 0-.91-.08z"/></svg>',
    pinterest:
      '<svg viewBox="0 0 24 24" fill="#BD081C" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.88 3.14-4.58 0-2.4-1.72-4.07-4.18-4.07-2.85 0-4.52 2.14-4.52 4.34 0 .86.33 1.78.74 2.28.08.1.09.19.07.29l-.28 1.13c-.04.18-.15.22-.34.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.05 6.6-6.05 3.47 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.21-5.18 6.21-1.01 0-1.96-.53-2.29-1.15l-.62 2.38c-.23.87-.84 1.96-1.25 2.63A10.02 10.02 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>',
    discord:
      '<svg viewBox="0 0 24 24" fill="#5865F2" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>',
    google:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>',
    microsoft:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="9.5" height="9.5" fill="#F25022"/><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00"/><rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF"/><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900"/></svg>',
    apple:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    notion:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.98-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.934zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.14c-.093-.514.28-.887.747-.933z"/></svg>',
    slack:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E01E5A" d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z"/><path fill="#36C5F0" d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z"/><path fill="#2EB67D" d="M18.958 8.834a2.528 2.528 0 0 1 2.52-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.52V8.834zm-1.271 0a2.528 2.528 0 0 1-2.521 2.521 2.528 2.528 0 0 1-2.521-2.521V2.522A2.528 2.528 0 0 1 15.166 0a2.528 2.528 0 0 1 2.521 2.522v6.312z"/><path fill="#ECB22E" d="M15.166 18.958a2.528 2.528 0 0 1 2.521 2.52A2.528 2.528 0 0 1 15.166 24a2.528 2.528 0 0 1-2.521-2.522v-2.52h2.521zm0-1.271a2.528 2.528 0 0 1-2.521-2.521 2.528 2.528 0 0 1 2.521-2.521h6.312A2.528 2.528 0 0 1 24 15.166a2.528 2.528 0 0 1-2.522 2.521h-6.312z"/></svg>',
    zoom:
      '<svg viewBox="0 0 24 24" fill="#0B5CFF" aria-hidden="true"><path d="M4.5 6A2.5 2.5 0 0 0 2 8.5v7A2.5 2.5 0 0 0 4.5 18h9a2.5 2.5 0 0 0 2.5-2.5v-7A2.5 2.5 0 0 0 13.5 6h-9zm12.8 4.1 3.7-2.7c.4-.3 1 0 1 .5v8.2c0 .5-.6.8-1 .5l-3.7-2.7v-3.8z"/></svg>',
    dropbox:
      '<svg viewBox="0 0 24 24" fill="#0061FF" aria-hidden="true"><path d="M6 2L0 6l6 4 6-4-6-4zm12 0l-6 4 6 4 6-4-6-4zM0 14l6 4 6-4-6-4-6 4zm18-4l-6 4 6 4 6-4-6-4zM6 19.2l6 3.8 6-3.8-6-3.9-6 3.9z"/></svg>',
    trello:
      '<svg viewBox="0 0 24 24" fill="#0052CC" aria-hidden="true"><path d="M21 2H3a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zM10.4 17.5a1 1 0 0 1-1 1H5.6a1 1 0 0 1-1-1V5.6a1 1 0 0 1 1-1h3.8a1 1 0 0 1 1 1v11.9zm9-5.5a1 1 0 0 1-1 1h-3.8a1 1 0 0 1-1-1V5.6a1 1 0 0 1 1-1h3.8a1 1 0 0 1 1 1V12z"/></svg>',
    adobe:
      '<svg viewBox="0 0 24 24" fill="#FF0000" aria-hidden="true"><path d="M13.966 22.624l-1.69-4.281H8.122l3.892-9.144 5.662 13.425h-3.71zM8.884 1.376H0v21.248L8.884 1.376zm6.232 0L24 22.624V1.376h-8.884z"/></svg>',
    netflix:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#B20710" d="M5.398 1.05V24c1.873-.225 2.81-.312 4.715-.398v-9.22zM13.887 0v9.63L18.6 22.951c-.043-7.86-.004-15.913.002-22.95z"/><path fill="#E50914" d="M5.398 0v.006c3.028 8.556 5.37 15.175 8.348 23.596 2.344.058 4.85.398 4.854.398-2.8-7.924-5.923-16.747-8.487-24z"/></svg>',
    spotify:
      '<svg viewBox="0 0 24 24" fill="#1DB954" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="#FF0000" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    twitch:
      '<svg viewBox="0 0 24 24" fill="#9146FF" aria-hidden="true"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/></svg>',
    steam:
      '<svg viewBox="0 0 24 24" fill="var(--logo-steam)" aria-hidden="true"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658a3.387 3.387 0 0 1 1.912-.59c.064 0 .125.004.188.006l2.861-4.142V8.91a4.528 4.528 0 0 1 4.524-4.524c2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396a3.406 3.406 0 0 1-3.332-2.751L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0zM7.54 18.21l-1.473-.61a2.54 2.54 0 0 0 4.716-.674 2.546 2.546 0 0 0-3.243-2.668l1.523.63a1.87 1.87 0 1 1-1.523 3.322zm11.415-9.303a3.015 3.015 0 0 0-3.015-3.015 3.015 3.015 0 0 0-3.015 3.015 3.015 3.015 0 0 0 3.015 3.015 3.015 3.015 0 0 0 3.015-3.015zm-5.273-.005a2.266 2.266 0 1 1 4.532 0 2.266 2.266 0 0 1-4.532 0z"/></svg>',
    playstation:
      '<svg viewBox="0 0 24 24" fill="var(--logo-ps)" aria-hidden="true"><path d="M8.985 2.596v17.548l3.915 1.26V6.688c0-.69.304-1.151.794-.991.636.181.76.814.76 1.505v5.876c2.441 1.193 4.362-.002 4.362-3.153 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.393-1.502zm4.656 16.242l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.49v-2.385l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.84zM1.808 18.6c-1.9-.54-2.212-1.662-1.347-2.313.79-.596 2.131-1.05 2.131-1.05l5.554-1.976v2.266L4.15 16.953c-.715.258-.826.625-.246.818.586.192 1.637.139 2.357-.123l1.885-.672v2.025c-.12.02-.252.04-.376.058-1.888.308-3.892.182-5.962-.459z"/></svg>',
    xbox:
      '<svg viewBox="0 0 24 24" fill="#107C10" aria-hidden="true"><path d="M4.102 21.033A11.947 11.947 0 0 0 12 24a11.96 11.96 0 0 0 7.902-2.967c1.877-1.912-4.316-8.709-7.902-11.417-3.582 2.708-9.779 9.505-7.898 11.417zm11.16-14.406c2.5 2.961 7.484 10.313 6.076 12.912A11.942 11.942 0 0 0 24 12.004a11.95 11.95 0 0 0-3.57-8.536s-.027-.022-.082-.042a.157.157 0 0 0-.045-.016c-.974-.245-3.17.619-5.04 3.217zm-6.524 0c-1.87-2.598-4.066-3.462-5.04-3.217a.157.157 0 0 0-.045.016c-.055.02-.082.042-.082.042A11.95 11.95 0 0 0 0 12.004a11.942 11.942 0 0 0 2.662 7.535c-1.408-2.6 3.576-9.951 6.076-12.912zM12 3.735S9.054 1.98 6.453 2.091a.7.7 0 0 0-.294.072 11.945 11.945 0 0 1 11.682 0 .7.7 0 0 0-.294-.072C14.946 1.98 12 3.735 12 3.735z"/></svg>',
    epicgames:
      '<svg viewBox="0 0 24 24" fill="var(--logo-epic)" aria-hidden="true"><path d="M3.537 0C2.165 0 1.66.506 1.66 1.879V18.44c0 .317.078.606.26.835.16.2.426.37.756.51l8.533 3.972c.27.12.53.243.791.243.26 0 .52-.123.79-.243l8.534-3.972c.33-.14.596-.31.756-.51.182-.229.26-.518.26-.835V1.879C22.34.506 21.835 0 20.463 0H3.537zm3.437 3.6h4.24v1.77H8.854v2.666h2.15v1.77h-2.15v3.263h2.46v1.77H6.974V3.6zm5.37 0h2.08c1.48 0 2.38.79 2.38 2.26 0 1.49-.9 2.31-2.38 2.31h-.2V14.84h-1.88V3.6zm1.88 1.69v1.2h.24c.38 0 .58-.21.58-.6 0-.39-.2-.6-.58-.6h-.24zM12 20.52l-3.23-1.5h6.46L12 20.52z"/></svg>',
    paypal:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#003087" d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106z"/><path fill="#0079C1" d="M21.222 6.917a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/></svg>',
    amazon:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.074-1.052-.872-1.238-1.276-1.814-2.106-1.734 1.767-2.962 2.297-5.209 2.297-2.66 0-4.731-1.641-4.731-4.925 0-2.565 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.095v-.41c0-.753.06-1.642-.383-2.294-.385-.579-1.124-.82-1.775-.82-1.205 0-2.277.618-2.54 1.897-.054.285-.261.567-.549.582l-3.061-.333c-.259-.056-.548-.266-.472-.66C5.673 1.755 8.211.75 10.674.75c1.24 0 2.863.33 3.84 1.27 1.24 1.158 1.122 2.705 1.122 4.388v3.973c0 1.196.496 1.72.962 2.368.164.231.2.507-.008.678-.522.435-1.45 1.243-1.961 1.696l.015-.028z"/><path fill="#FF9900" d="M20.892 20.093c-2.62 1.933-6.418 2.963-9.687 2.963-4.585 0-8.716-1.694-11.84-4.513-.245-.221-.026-.523.269-.351 3.37 1.961 7.539 3.14 11.844 3.14 2.905 0 6.101-.602 9.042-1.849.444-.188.816.292.372.61zm1.076-1.23c-.334-.428-2.212-.202-3.056-.102-.257.031-.296-.193-.065-.354 1.497-1.053 3.952-.749 4.239-.396.287.356-.076 2.82-1.483 3.997-.216.181-.422.084-.326-.155.317-.79 1.026-2.562.691-2.99z"/></svg>',
    ebay:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E53238" d="M6.6 8C4 8 2.1 9.9 2.1 12.5S4 17 6.6 17c1.9 0 3.4-.9 4-2.3H8.5c-.4.4-1 .7-1.9.7-1.2 0-2.1-.6-2.4-1.7h6.6c.1-.3.1-.7.1-1.1 0-2.7-1.8-4.6-4.3-4.6zm-2.3 3.7c.3-1 1.2-1.7 2.3-1.7s2 .7 2.2 1.7H4.3z"/><path fill="#0064D2" d="M12.7 5h2.2v4.3c.6-.8 1.6-1.3 2.8-1.3 2.4 0 4 1.9 4 4.5s-1.6 4.5-4 4.5c-1.2 0-2.2-.5-2.8-1.3v1h-2.2V5zm4.5 4.8c-1.4 0-2.3 1.1-2.3 2.7s.9 2.7 2.3 2.7 2.3-1.1 2.3-2.7-.9-2.7-2.3-2.7z"/></svg>',
    wise:
      '<svg class="icon-badge" viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect width="40" height="40" fill="#9FE870"/><g transform="translate(8 8)"><path fill="#163300" d="M6.863 2.2 1.5 8.532l3.835 3.218L2.04 16.5h9.27l1.05-2.2H6.51l2.43-3.19L6.7 9.21 10.67 4.4h7.18l-6.48 17.4h2.89L22.5 2.2H6.863z"/></g></svg>',
    airbnb:
      '<svg viewBox="0 0 24 24" fill="#FF5A5F" aria-hidden="true"><path d="M12 1.5c-1.88 0-3.27 1.39-4.3 3.43L3.02 14.3c-.64 1.28-1.02 2.28-1.02 3.31 0 2.75 2.16 4.89 4.94 4.89 1.93 0 3.74-.96 5.06-2.44 1.32 1.48 3.13 2.44 5.06 2.44 2.78 0 4.94-2.14 4.94-4.89 0-1.03-.38-2.03-1.02-3.31L16.3 4.93C15.27 2.89 13.88 1.5 12 1.5zm0 2.15c.93 0 1.72.81 2.42 2.21l4.66 9.33c.54 1.07.77 1.76.77 2.42 0 1.56-1.22 2.74-2.79 2.74-1.45 0-2.85-.88-3.82-2.18.92-1.35 1.41-2.67 1.41-3.81 0-1.6-1.15-2.81-2.65-2.81s-2.65 1.21-2.65 2.81c0 1.14.49 2.46 1.41 3.81-.97 1.3-2.37 2.18-3.82 2.18-1.57 0-2.79-1.18-2.79-2.74 0-.66.23-1.35.77-2.42l4.66-9.33c.7-1.4 1.49-2.21 2.42-2.21zm0 10.05c.36 0 .55.28.55.66 0 .61-.24 1.33-.55 1.91-.31-.58-.55-1.3-.55-1.91 0-.38.19-.66.55-.66z"/></svg>',
  };

  // Safe localStorage helpers
  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  function removeStorage(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage restrictions
    }
  }

  // Load services strictly from the pure JSON block in index.html
  function loadServices() {
    const dataEl = document.getElementById('services-data');
    if (!dataEl) return [];
    try {
      const parsed = JSON.parse(dataEl.textContent || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      console.error('Failed to parse #services-data JSON:', err);
      return [];
    }
  }

  function loadCheckedSet() {
    try {
      const raw = readStorage(STORAGE_KEYS.checked, '[]');
      const arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveCheckedSet(set) {
    writeStorage(STORAGE_KEYS.checked, JSON.stringify(Array.from(set)));
  }

  function getHostname(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return url;
    }
  }

  function getLogoMarkup(service) {
    if (ICONS[service.id]) {
      return ICONS[service.id];
    }
    const initials = String(service.name || '?')
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || '?';
    return `<span class="logo-monogram" aria-hidden="true">${escapeHtml(initials)}</span>`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // State
  const services = loadServices();
  const checkedIds = loadCheckedSet();
  let activeCategory = 'All';
  let searchQuery = '';

  // Prune any checked IDs no longer in the dataset
  const validIds = new Set(services.map((s) => s.id));
  for (const id of Array.from(checkedIds)) {
    if (!validIds.has(id)) checkedIds.delete(id);
  }

  // DOM References
  const gridEl = document.getElementById('services-grid');
  const pillsEl = document.getElementById('category-pills');
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  const searchShortcut = document.getElementById('search-shortcut');
  const resultsSummary = document.getElementById('results-summary');
  const emptyState = document.getElementById('empty-state');
  const emptyResetBtn = document.getElementById('empty-reset-btn');
  const emptySuggestBtn = document.getElementById('empty-suggest-btn');
  const trackerCount = document.getElementById('tracker-count');
  const trackerFill = document.getElementById('tracker-fill');
  const resetProgressBtn = document.getElementById('reset-progress');

  // Theme
  const themeToggle = document.getElementById('theme-toggle');
  const themeToggleLabel = document.getElementById('theme-toggle-label');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    if (themeMeta) themeMeta.setAttribute('content', isDark ? '#000000' : '#FFFFFF');
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Switch to light mode' : 'Invert colors to dark mode'
    );
    themeToggleLabel.textContent = isDark ? 'Light' : 'Invert';
  }

  applyTheme(readStorage(STORAGE_KEYS.theme, 'light'));

  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    writeStorage(STORAGE_KEYS.theme, next);
  });

  // Security Tips Banner
  const tipsBanner = document.getElementById('tips-banner');
  const tipsDismiss = document.getElementById('tips-dismiss');
  const footerTipsBtn = document.getElementById('footer-tips-btn');

  if (readStorage(STORAGE_KEYS.tipsDismissed, '0') === '1') {
    tipsBanner.hidden = true;
  }

  tipsDismiss.addEventListener('click', () => {
    tipsBanner.hidden = true;
    writeStorage(STORAGE_KEYS.tipsDismissed, '1');
  });

  footerTipsBtn.addEventListener('click', () => {
    tipsBanner.hidden = false;
    removeStorage(STORAGE_KEYS.tipsDismissed);
    tipsBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // Category Pills
  function getCategoryCounts() {
    const counts = { All: services.length };
    for (const s of services) {
      counts[s.category] = (counts[s.category] || 0) + 1;
    }
    return counts;
  }

  function renderPills() {
    const counts = getCategoryCounts();
    const extraCats = Array.from(new Set(services.map((s) => s.category))).filter(
      (c) => !CATEGORIES.includes(c)
    );
    const allCats = [...CATEGORIES, ...extraCats];

    pillsEl.innerHTML = allCats
      .map((category) => {
        const isActive = category === activeCategory;
        const count = counts[category] || 0;
        return `
          <button
            type="button"
            class="pill${isActive ? ' is-active' : ''}"
            data-category="${escapeHtml(category)}"
            aria-pressed="${isActive}"
          >
            <span>${escapeHtml(category)}</span>
            <span class="pill-count">${count}</span>
          </button>
        `;
      })
      .join('');
  }

  pillsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.getAttribute('data-category');
    renderPills();
    renderGrid();
  });

  // Filtering
  function getFilteredServices() {
    const query = searchQuery.trim().toLowerCase();
    return services.filter((service) => {
      const matchCategory = activeCategory === 'All' || service.category === activeCategory;
      if (!matchCategory) return false;
      if (!query) return true;

      const haystack = [
        service.name,
        service.category,
        service.instruction || '',
        getHostname(service.url),
        Array.isArray(service.keywords) ? service.keywords.join(' ') : '',
      ]
        .join(' ')
        .toLowerCase();

      return query.split(/\s+/).every((term) => haystack.includes(term));
    });
  }

  // Tracker UI
  function updateTracker() {
    const total = services.length;
    const done = checkedIds.size;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    trackerCount.textContent = `${done} / ${total} checked`;
    trackerFill.style.width = `${pct}%`;
    resetProgressBtn.hidden = done === 0;
  }

  resetProgressBtn.addEventListener('click', () => {
    checkedIds.clear();
    saveCheckedSet(checkedIds);
    updateTracker();
    renderGrid();
  });

  // Render Grid
  function renderGrid() {
    const filtered = getFilteredServices();
    const total = services.length;

    if (searchQuery.trim() || activeCategory !== 'All') {
      resultsSummary.textContent = `Showing ${filtered.length} of ${total} service${total === 1 ? '' : 's'}`;
    } else {
      resultsSummary.textContent = `Showing ${total} service${total === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    const checkIcon =
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>';
    const boxIcon =
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1"/></svg>';

    gridEl.innerHTML = filtered
      .map((service) => {
        const isChecked = checkedIds.has(service.id);
        const host = getHostname(service.url);
        const instruction = service.instruction || 'Open official account security settings';
        return `
          <article
            class="card${isChecked ? ' is-checked' : ''}"
            data-id="${escapeHtml(service.id)}"
            role="listitem"
          >
            <div class="card-top">
              <div class="card-logo" aria-hidden="true">
                ${getLogoMarkup(service)}
              </div>
              <button
                type="button"
                class="check-toggle"
                data-toggle-check="${escapeHtml(service.id)}"
                aria-pressed="${isChecked}"
                aria-label="${isChecked ? `Unmark ${service.name} as updated` : `Mark ${service.name} as updated`}"
                title="${isChecked ? 'Click to uncheck' : 'Mark as updated in this session'}"
              >
                ${isChecked ? checkIcon : boxIcon}
                <span>${isChecked ? 'Done' : 'Check'}</span>
              </button>
            </div>

            <div class="card-body">
              <h3 class="card-title">${escapeHtml(service.name)}</h3>
              <p class="card-domain" title="${escapeHtml(service.url)}">${escapeHtml(host)}</p>
              <span class="card-tag">${escapeHtml(service.category)}</span>
              <p class="card-instruction">${escapeHtml(instruction)}</p>
            </div>

            <a
              class="card-link"
              href="${escapeHtml(service.url)}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Change password on ${escapeHtml(service.name)} (opens in new tab)"
            >
              <span>Change Password</span>
              <span class="arrow" aria-hidden="true">↗</span>
            </a>
          </article>
        `;
      })
      .join('');
  }

  // Toggle checked status via event delegation
  gridEl.addEventListener('click', (event) => {
    const toggleBtn = event.target.closest('[data-toggle-check]');
    if (!toggleBtn) return;

    const id = toggleBtn.getAttribute('data-toggle-check');
    if (checkedIds.has(id)) {
      checkedIds.delete(id);
    } else {
      checkedIds.add(id);
    }
    saveCheckedSet(checkedIds);
    updateTracker();

    // Update just this card without losing focus on the button
    const card = toggleBtn.closest('.card');
    if (card) {
      const isChecked = checkedIds.has(id);
      const service = services.find((s) => s.id === id);
      card.classList.toggle('is-checked', isChecked);
      toggleBtn.setAttribute('aria-pressed', String(isChecked));
      toggleBtn.setAttribute(
        'aria-label',
        isChecked
          ? `Unmark ${service ? service.name : id} as updated`
          : `Mark ${service ? service.name : id} as updated`
      );
      toggleBtn.title = isChecked
        ? 'Click to uncheck'
        : 'Mark as updated in this session';
      toggleBtn.innerHTML = isChecked
        ? '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg><span>Done</span>'
        : '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1"/></svg><span>Check</span>';
    }
  });

  // Search Input
  function syncSearchUi() {
    const hasValue = searchInput.value.length > 0;
    searchClear.hidden = !hasValue;
    searchShortcut.hidden = hasValue;
  }

  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    syncSearchUi();
    renderGrid();
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    syncSearchUi();
    renderGrid();
    searchInput.focus();
  });

  emptyResetBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    activeCategory = 'All';
    syncSearchUi();
    renderPills();
    renderGrid();
    searchInput.focus();
  });

  // ==========================================================================
  // Quick Password Generator (Web Crypto API)
  // ==========================================================================

  const generatorDrawer = document.getElementById('generator-drawer');
  const generatorToggle = document.getElementById('generator-toggle');
  const generatorClose = document.getElementById('generator-close');
  const footerGeneratorBtn = document.getElementById('footer-generator-btn');
  const generatedPasswordEl = document.getElementById('generated-password');
  const regenerateBtn = document.getElementById('regenerate-btn');
  const copyBtn = document.getElementById('copy-btn');
  const copyBtnLabel = document.getElementById('copy-btn-label');
  const lengthSlider = document.getElementById('length-slider');
  const lengthValue = document.getElementById('length-value');
  const optUpper = document.getElementById('opt-upper');
  const optLower = document.getElementById('opt-lower');
  const optNumbers = document.getElementById('opt-numbers');
  const optSymbols = document.getElementById('opt-symbols');
  const optNoAmbiguous = document.getElementById('opt-no-ambiguous');
  const strengthLabel = document.getElementById('strength-label');
  const strengthSegs = Array.from(document.querySelectorAll('.strength-seg'));

  const CHARSETS = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{}:;,.?/',
  };
  const AMBIGUOUS_RE = /[0O1lI]/g;

  let copyTimeout = null;
  let currentPassword = '';

  // Unbiased cryptographic random integer in [0, max)
  function cryptoRandomInt(max) {
    if (max <= 0) return 0;
    const array = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / max) * max;
    let value;
    do {
      crypto.getRandomValues(array);
      value = array[0];
    } while (value >= limit);
    return value % max;
  }

  function shuffleArray(items) {
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = cryptoRandomInt(i + 1);
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function getActivePools() {
    const strip = (set) => (optNoAmbiguous.checked ? set.replace(AMBIGUOUS_RE, '') : set);
    const pools = [];
    if (optUpper.checked) pools.push(strip(CHARSETS.upper));
    if (optLower.checked) pools.push(strip(CHARSETS.lower));
    if (optNumbers.checked) pools.push(strip(CHARSETS.numbers));
    if (optSymbols.checked) pools.push(strip(CHARSETS.symbols));
    return pools.filter((p) => p.length > 0);
  }

  function updateStrength(length, poolSize) {
    const bits = poolSize > 1 ? Math.round(length * Math.log2(poolSize)) : 0;
    let level = 1;
    let text = 'Weak';
    if (bits >= 96) {
      level = 4;
      text = 'Very strong';
    } else if (bits >= 72) {
      level = 3;
      text = 'Strong';
    } else if (bits >= 48) {
      level = 2;
      text = 'Fair';
    }
    strengthSegs.forEach((seg, idx) => {
      seg.classList.toggle('is-filled', idx < level);
    });
    strengthLabel.textContent = `${text} · ~${bits} bits`;
  }

  function generatePassword() {
    const length = Number(lengthSlider.value);
    lengthValue.textContent = String(length);
    const pools = getActivePools();
    if (pools.length === 0) return;

    const combined = pools.join('');
    const chars = [];

    // Ensure at least one character from each enabled set
    for (const pool of pools) {
      if (chars.length < length) {
        chars.push(pool.charAt(cryptoRandomInt(pool.length)));
      }
    }

    while (chars.length < length) {
      chars.push(combined.charAt(cryptoRandomInt(combined.length)));
    }

    currentPassword = shuffleArray(chars).join('');
    generatedPasswordEl.textContent = currentPassword;
    updateStrength(length, combined.length);
  }

  function enforceAtLeastOneSet(changedCheckbox) {
    const setBoxes = [optUpper, optLower, optNumbers, optSymbols];
    if (!setBoxes.some((box) => box.checked)) {
      changedCheckbox.checked = true;
    }
    generatePassword();
  }

  function setGeneratorOpen(isOpen) {
    generatorDrawer.hidden = !isOpen;
    generatorToggle.setAttribute('aria-expanded', String(isOpen));
    if (isOpen && !currentPassword) {
      generatePassword();
    }
    if (isOpen) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  generatorToggle.addEventListener('click', () => {
    setGeneratorOpen(generatorDrawer.hidden);
  });

  generatorClose.addEventListener('click', () => {
    setGeneratorOpen(false);
    generatorToggle.focus();
  });

  footerGeneratorBtn.addEventListener('click', () => {
    setGeneratorOpen(true);
  });

  regenerateBtn.addEventListener('click', generatePassword);
  lengthSlider.addEventListener('input', generatePassword);

  [optUpper, optLower, optNumbers, optSymbols].forEach((checkbox) => {
    checkbox.addEventListener('change', () => enforceAtLeastOneSet(checkbox));
  });
  optNoAmbiguous.addEventListener('change', generatePassword);

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  copyBtn.addEventListener('click', async () => {
    if (!currentPassword) return;
    try {
      await copyText(currentPassword);
      copyBtnLabel.textContent = 'Copied ✓';
      clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => {
        copyBtnLabel.textContent = 'Copy';
      }, 1800);
    } catch {
      copyBtnLabel.textContent = 'Select manually';
      setTimeout(() => {
        copyBtnLabel.textContent = 'Copy';
      }, 1800);
    }
  });

  // ==========================================================================
  // Suggest a Missing Site Modal
  // ==========================================================================

  const suggestModal = document.getElementById('suggest-modal');
  const suggestClose = document.getElementById('suggest-close');
  const suggestForm = document.getElementById('suggest-form');
  const sugName = document.getElementById('sug-name');
  const sugUrl = document.getElementById('sug-url');
  const sugCategory = document.getElementById('sug-category');
  const sugNote = document.getElementById('sug-note');
  const sugJson = document.getElementById('sug-json');
  const sugCopy = document.getElementById('sug-copy');

  const suggestTriggers = [
    document.getElementById('tips-suggest-btn'),
    document.getElementById('footer-suggest-btn'),
    emptySuggestBtn,
  ];

  let lastFocusedElement = null;

  function buildSuggestedEntry() {
    const rawName = sugName.value.trim() || 'Example Service';
    const slug = rawName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 24) || 'service';
    return {
      id: slug,
      name: rawName,
      category: sugCategory.value,
      url: sugUrl.value.trim() || 'https://example.com/account/security',
      instruction: sugNote.value.trim() || 'Settings → Security → Change password',
    };
  }

  function updateSuggestPreview() {
    sugJson.textContent = JSON.stringify(buildSuggestedEntry(), null, 2);
  }

  function openSuggestModal() {
    lastFocusedElement = document.activeElement;
    if (searchQuery.trim() && !sugName.value.trim()) {
      sugName.value = searchQuery.trim();
    }
    updateSuggestPreview();
    suggestModal.hidden = false;
    sugName.focus();
  }

  function closeSuggestModal() {
    suggestModal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  suggestTriggers.forEach((btn) => {
    if (btn) btn.addEventListener('click', openSuggestModal);
  });

  suggestClose.addEventListener('click', closeSuggestModal);

  suggestModal.addEventListener('click', (event) => {
    if (event.target === suggestModal) closeSuggestModal();
  });

  [sugName, sugUrl, sugCategory, sugNote].forEach((el) => {
    el.addEventListener('input', updateSuggestPreview);
    el.addEventListener('change', updateSuggestPreview);
  });

  sugCopy.addEventListener('click', async () => {
    try {
      await copyText(sugJson.textContent);
      sugCopy.textContent = 'Copied ✓';
      setTimeout(() => {
        sugCopy.textContent = 'Copy JSON';
      }, 1800);
    } catch {
      sugCopy.textContent = 'Copy failed';
      setTimeout(() => {
        sugCopy.textContent = 'Copy JSON';
      }, 1800);
    }
  });

  suggestForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const entry = buildSuggestedEntry();
    const subject = encodeURIComponent(`PassDir site suggestion: ${entry.name}`);
    const body = encodeURIComponent(
      `Suggested service for PassDir:\n\n${JSON.stringify(entry, null, 2)}\n`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    closeSuggestModal();
  });

  // ==========================================================================
  // Keyboard Shortcuts
  // ==========================================================================

  function isEditableTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!suggestModal.hidden) {
        closeSuggestModal();
        return;
      }
      if (!generatorDrawer.hidden) {
        setGeneratorOpen(false);
        return;
      }
      if (document.activeElement === searchInput && searchInput.value) {
        searchInput.value = '';
        searchQuery = '';
        syncSearchUi();
        renderGrid();
      }
      return;
    }

    if (event.metaKey || event.ctrlKey || event.altKey) return;

    if (event.key === '/' && !isEditableTarget(document.activeElement)) {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }

    if ((event.key === 'g' || event.key === 'G') && !isEditableTarget(document.activeElement) && suggestModal.hidden) {
      event.preventDefault();
      setGeneratorOpen(generatorDrawer.hidden);
    }
  });

  // Initial Render
  generatePassword();
  renderPills();
  updateTracker();
  renderGrid();
})();
