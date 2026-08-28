// Cosmos Controller Default App Catalog
// Profiles are 100% PRIVATE to each visitor's own local browser/machine.

const DEFAULT_APPS = [
  // --- Communications ---
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    category: 'Communication',
    url: 'https://web.whatsapp.com',
    icon: 'fa-brands fa-whatsapp',
    color: '#25D366',
    description: 'Direct messaging, calls & groups',
    pinned: true,
    badge: 'Popular'
  },
  {
    id: 'botim',
    name: 'Botim',
    category: 'Communication',
    url: 'https://web.botim.me',
    icon: 'fa-solid fa-phone-volume',
    color: '#10A5F5',
    description: 'Video calling, messaging & meetings',
    pinned: true
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'Communication',
    url: 'https://app.slack.com/client',
    icon: 'fa-brands fa-slack',
    color: '#ECB22E',
    description: 'Team channels, messaging and huddles',
    pinned: true
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    category: 'Communication',
    url: 'https://teams.microsoft.com',
    icon: 'fa-solid fa-users-rectangle',
    color: '#5059C9',
    description: 'Team collaboration, video meetings & chats',
    pinned: true
  },
  {
    id: 'gmail',
    name: 'Gmail',
    category: 'Communication',
    url: 'https://mail.google.com',
    icon: 'fa-solid fa-envelope',
    color: '#EA4335',
    description: 'Google Mail inbox and communications',
    pinned: true
  },
  {
    id: 'telegram',
    name: 'Telegram Web',
    category: 'Communication',
    url: 'https://web.telegram.org/k/',
    icon: 'fa-brands fa-telegram',
    color: '#229ED9',
    description: 'Fast cloud-based messaging & channels',
    pinned: false
  },
  {
    id: 'discord',
    name: 'Discord',
    category: 'Communication',
    url: 'https://discord.com/app',
    icon: 'fa-brands fa-discord',
    color: '#5865F2',
    description: 'Voice chat, communities & servers',
    pinned: false
  },

  // --- AI Assistants ---
  {
    id: 'gemini',
    name: 'Google Gemini',
    category: 'AI Assistants',
    url: 'https://gemini.google.com',
    icon: 'fa-solid fa-wand-magic-sparkles',
    color: '#4E88F5',
    description: 'Google\'s multimodal next-gen AI assistant',
    pinned: true,
    badge: 'AI'
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI Assistants',
    url: 'https://chatgpt.com',
    icon: 'fa-solid fa-brain',
    color: '#10A37F',
    description: 'OpenAI intelligent conversational reasoning',
    pinned: true,
    badge: 'AI'
  },
  {
    id: 'claude',
    name: 'Claude AI',
    category: 'AI Assistants',
    url: 'https://claude.ai',
    icon: 'fa-solid fa-sparkles',
    color: '#D97706',
    description: 'Anthropic advanced AI for coding & writing',
    pinned: true,
    badge: 'AI'
  },
  {
    id: 'notebooklm',
    name: 'Gemini NotebookLM',
    category: 'AI Assistants',
    url: 'https://notebooklm.google.com',
    icon: 'fa-solid fa-book-bookmark',
    color: '#1A73E8',
    description: 'AI research notes, synthesis & podcast audio',
    pinned: true,
    badge: 'Notes'
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    category: 'AI Assistants',
    url: 'https://www.perplexity.ai',
    icon: 'fa-solid fa-compass',
    color: '#20B2AA',
    description: 'Real-time AI search & cited research',
    pinned: false
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    category: 'AI Assistants',
    url: 'https://chat.deepseek.com',
    icon: 'fa-solid fa-microchip',
    color: '#3B82F6',
    description: 'Advanced reasoning & open AI model',
    pinned: false
  },

  // --- Social Media ---
  {
    id: 'youtube',
    name: 'YouTube',
    category: 'Social Media',
    url: 'https://www.youtube.com',
    icon: 'fa-brands fa-youtube',
    color: '#FF0000',
    description: 'Watch videos, live streams, tutorials & podcasts',
    pinned: true,
    badge: 'Video'
  },
  {
    id: 'instagram',
    name: 'Instagram',
    category: 'Social Media',
    url: 'https://www.instagram.com',
    icon: 'fa-brands fa-instagram',
    color: '#E1306C',
    description: 'Photos, reels, stories & creator messaging',
    pinned: false
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    category: 'Social Media',
    url: 'https://x.com',
    icon: 'fa-brands fa-x-twitter',
    color: '#FFFFFF',
    description: 'Real-time trending news, posts & live spaces',
    pinned: false
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    category: 'Social Media',
    url: 'https://www.linkedin.com',
    icon: 'fa-brands fa-linkedin',
    color: '#0A66C2',
    description: 'Professional network, career updates & articles',
    pinned: false
  },
  {
    id: 'reddit',
    name: 'Reddit',
    category: 'Social Media',
    url: 'https://www.reddit.com',
    icon: 'fa-brands fa-reddit',
    color: '#FF4500',
    description: 'Communities, forums, topics & discussions',
    pinned: false
  },

  // --- Tools & Productivity ---
  {
    id: 'github',
    name: 'GitHub',
    category: 'Productivity',
    url: 'https://github.com',
    icon: 'fa-brands fa-github',
    color: '#F0F6FC',
    description: 'Code repositories, PRs, issues and actions',
    pinned: true
  },
  {
    id: 'gdrive',
    name: 'Google Drive',
    category: 'Productivity',
    url: 'https://drive.google.com',
    icon: 'fa-brands fa-google-drive',
    color: '#34A853',
    description: 'Cloud storage, spreadsheets and documents',
    pinned: true
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Productivity',
    url: 'https://www.notion.so',
    icon: 'fa-solid fa-file-lines',
    color: '#FFFFFF',
    description: 'Connected workspace for notes and docs',
    pinned: false
  },
  {
    id: 'trello',
    name: 'Trello',
    category: 'Productivity',
    url: 'https://trello.com',
    icon: 'fa-brands fa-trello',
    color: '#0079BF',
    description: 'Kanban boards, project lists and cards',
    pinned: false
  },
  {
    id: 'calendar',
    name: 'Google Calendar',
    category: 'Productivity',
    url: 'https://calendar.google.com',
    icon: 'fa-solid fa-calendar-days',
    color: '#4285F4',
    description: 'Schedules, meetings and reminders',
    pinned: false
  }
];

const DEFAULT_INBOX_ITEMS = [
  {
    id: 'inbox-1',
    title: 'Review team messages and updates',
    appId: 'whatsapp',
    category: 'Communication',
    completed: false,
    priority: 'high',
    dueDate: 'Today'
  },
  {
    id: 'inbox-2',
    title: 'Check GitHub PRs and issue alerts',
    appId: 'github',
    category: 'Productivity',
    completed: false,
    priority: 'medium',
    dueDate: 'Today'
  },
  {
    id: 'inbox-3',
    title: 'Ask Gemini / ChatGPT for project planning',
    appId: 'gemini',
    category: 'AI Assistants',
    completed: false,
    priority: 'low',
    dueDate: 'Tomorrow'
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    appId: 'whatsapp',
    appName: 'WhatsApp',
    icon: 'fa-brands fa-whatsapp',
    color: '#25D366',
    title: 'New message from Project Team',
    message: 'Sarah: Please check the latest design updates.',
    time: '5m ago',
    unread: true,
    type: 'message'
  },
  {
    id: 'notif-2',
    appId: 'youtube',
    appName: 'YouTube',
    icon: 'fa-brands fa-youtube',
    color: '#FF0000',
    title: 'New Video Uploaded',
    message: 'Google DeepMind just published a new AI breakthrough video.',
    time: '20m ago',
    unread: true,
    type: 'video'
  },
  {
    id: 'notif-3',
    appId: 'github',
    appName: 'GitHub',
    icon: 'fa-brands fa-github',
    color: '#F0F6FC',
    title: 'Pull Request Review Requested',
    message: 'Main branch build succeeded. 1 review pending.',
    time: '1h ago',
    unread: false,
    type: 'alert'
  },
  {
    id: 'notif-4',
    appId: 'gemini',
    appName: 'Google Gemini',
    icon: 'fa-solid fa-wand-magic-sparkles',
    color: '#4E88F5',
    title: 'Gemini Workspace Ready',
    message: 'Multimodal AI prompt runner is ready for your questions.',
    time: '2h ago',
    unread: false,
    type: 'system'
  }
];
