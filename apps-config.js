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

  // --- Social Media & Video Streaming ---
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
    id: 'youtube-mobile',
    name: 'YouTube Mobile',
    category: 'Social Media',
    url: 'https://m.youtube.com',
    icon: 'fa-brands fa-youtube',
    color: '#FF0000',
    description: 'YouTube optimized for mobile viewing',
    pinned: false,
    badge: 'Mobile'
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
    id: 'instagram-mobile',
    name: 'Instagram Mobile',
    category: 'Social Media',
    url: 'https://m.instagram.com',
    icon: 'fa-brands fa-instagram',
    color: '#E1306C',
    description: 'Instagram optimized for mobile',
    pinned: false,
    badge: 'Mobile'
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
    id: 'twitter-mobile',
    name: 'X (Twitter) Mobile',
    category: 'Social Media',
    url: 'https://mobile.twitter.com',
    icon: 'fa-brands fa-x-twitter',
    color: '#FFFFFF',
    description: 'X optimized for mobile viewing',
    pinned: false,
    badge: 'Mobile'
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
    id: 'linkedin-mobile',
    name: 'LinkedIn Mobile',
    category: 'Social Media',
    url: 'https://m.linkedin.com',
    icon: 'fa-brands fa-linkedin',
    color: '#0A66C2',
    description: 'LinkedIn mobile app experience',
    pinned: false,
    badge: 'Mobile'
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
  {
    id: 'reddit-mobile',
    name: 'Reddit Mobile',
    category: 'Social Media',
    url: 'https://m.reddit.com',
    icon: 'fa-brands fa-reddit',
    color: '#FF4500',
    description: 'Reddit mobile optimized view',
    pinned: false,
    badge: 'Mobile'
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    category: 'Social Media',
    url: 'https://www.tiktok.com',
    icon: 'fa-brands fa-tiktok',
    color: '#25F4EE',
    description: 'Short-form videos, trends & creators',
    pinned: false,
    badge: 'Trending'
  },
  {
    id: 'tiktok-mobile',
    name: 'TikTok Mobile',
    category: 'Social Media',
    url: 'https://m.tiktok.com',
    icon: 'fa-brands fa-tiktok',
    color: '#25F4EE',
    description: 'TikTok native mobile experience',
    pinned: false,
    badge: 'Mobile'
  },
  {
    id: 'twitch',
    name: 'Twitch',
    category: 'Social Media',
    url: 'https://www.twitch.tv',
    icon: 'fa-brands fa-twitch',
    color: '#9146FF',
    description: 'Live streaming, gaming & creators',
    pinned: false
  },
  {
    id: 'twitch-mobile',
    name: 'Twitch Mobile',
    category: 'Social Media',
    url: 'https://m.twitch.tv',
    icon: 'fa-brands fa-twitch',
    color: '#9146FF',
    description: 'Twitch mobile streaming platform',
    pinned: false,
    badge: 'Mobile'
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    category: 'Social Media',
    url: 'https://www.snapchat.com',
    icon: 'fa-brands fa-snapchat',
    color: '#FFFC00',
    description: 'Stories, messaging & AR filters',
    pinned: false
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    category: 'Social Media',
    url: 'https://www.pinterest.com',
    icon: 'fa-brands fa-pinterest',
    color: '#E60023',
    description: 'Visual inspiration, pins & ideas',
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

// REAL-TIME NOTIFICATIONS CONFIG
// These are triggered from actual app events, not fake demos
const REAL_TIME_NOTIFICATION_SOURCES = {
  whatsapp: {
    enabled: true,
    checkInterval: 30000, // 30 seconds
    endpoint: null, // User configures via API
    icon: 'fa-brands fa-whatsapp',
    color: '#25D366'
  },
  github: {
    enabled: true,
    checkInterval: 60000, // 1 minute
    endpoint: 'https://api.github.com/user/notifications',
    icon: 'fa-brands fa-github',
    color: '#F0F6FC'
  },
  youtube: {
    enabled: true,
    checkInterval: 120000, // 2 minutes
    endpoint: null, // YouTube API requires OAuth
    icon: 'fa-brands fa-youtube',
    color: '#FF0000'
  },
  gmail: {
    enabled: true,
    checkInterval: 45000, // 45 seconds
    endpoint: 'https://www.googleapis.com/gmail/v1/users/me/messages/unread',
    icon: 'fa-solid fa-envelope',
    color: '#EA4335'
  },
  slack: {
    enabled: true,
    checkInterval: 20000, // 20 seconds
    endpoint: null, // Slack webhook
    icon: 'fa-brands fa-slack',
    color: '#ECB22E'
  },
  twitter: {
    enabled: true,
    checkInterval: 60000, // 1 minute
    endpoint: null, // Twitter API endpoint
    icon: 'fa-brands fa-x-twitter',
    color: '#FFFFFF'
  },
  linkedin: {
    enabled: true,
    checkInterval: 120000, // 2 minutes
    endpoint: null, // LinkedIn API
    icon: 'fa-brands fa-linkedin',
    color: '#0A66C2'
  }
};

// Default empty notifications - NO FAKE DATA
const DEFAULT_NOTIFICATIONS = [];
