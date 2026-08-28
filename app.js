/**
 * Cosmos Controller - Main Application Engine
 * Unified Communication, Social Media & AI Workspace with In-Tab Browser, Notifications & Auth
 */

(function () {
  'use strict';

  // --- Storage Key Prefixes ---
  const GLOBAL_KEYS = {
    PROFILES: 'cosmos_controller_local_profiles',
    ACTIVE_PROFILE: 'cosmos_controller_active_profile_id',
    AUTH_USER: 'cosmos_controller_auth_user'
  };

  // --- State Variables ---
  let authUser = null;
  let profiles = [];
  let activeProfile = null;
  let apps = [];
  let inboxItems = [];
  let notifications = [];
  let currentCategory = 'all';
  let openTabs = []; // list of open app IDs in workspace
  let activeTabId = null; // currently focused tab
  let companionWindows = {};
  let currentActiveAiId = 'gemini';
  let currentAiPromptText = '';
  let liveNotifsEnabled = true;

  // Pomodoro State
  let pomoTimer = null;
  let pomoSeconds = 25 * 60;
  let pomoRunning = false;

  // --- Initialization ---
  function init() {
    checkAuthentication();
    loadProfiles();
    loadActiveProfileData();
    applyTheme();
    renderHeaderProfile();
    renderSidebarProfile();
    renderCategoryBadges();
    renderDashboard();
    renderNotifications();
    renderInbox();
    renderNotes();
    renderSettingsAppList();
    setupEventListeners();
    setupKeyboardShortcuts();
    updateStats();
    initPomodoro();
    startAutomatedEventSimulator();
  }

  // --- Authentication System (Google & Local) ---
  function checkAuthentication() {
    const authScreen = document.getElementById('authScreen');
    try {
      const savedAuth = localStorage.getItem(GLOBAL_KEYS.AUTH_USER);
      if (savedAuth) {
        authUser = JSON.parse(savedAuth);
        if (authScreen) authScreen.classList.add('hidden');
      } else {
        if (authScreen) authScreen.classList.remove('hidden');
      }
    } catch (e) {
      if (authScreen) authScreen.classList.remove('hidden');
    }
  }

  function handleGoogleLogin() {
    // Simulated instant Google Auth (or real user OAuth)
    authUser = {
      provider: 'google',
      name: 'Yogesh (Google Workspace)',
      email: 'yogesh.dev@gmail.com',
      avatar: '👨‍💻',
      signedInAt: new Date().toISOString()
    };

    localStorage.setItem(GLOBAL_KEYS.AUTH_USER, JSON.stringify(authUser));

    // Update active profile name to match Google User if default
    if (activeProfile) {
      activeProfile.name = 'Yogesh';
      activeProfile.avatar = '👨‍💻';
      saveProfiles();
      renderHeaderProfile();
      renderSidebarProfile();
    }

    const authScreen = document.getElementById('authScreen');
    if (authScreen) authScreen.classList.add('hidden');

    showToast('Signed in with Google', 'Welcome back to Cosmos Controller!');
  }

  function handleGuestLogin() {
    authUser = {
      provider: 'local',
      name: activeProfile ? activeProfile.name : 'Yogesh',
      avatar: '👨‍💻',
      signedInAt: new Date().toISOString()
    };

    localStorage.setItem(GLOBAL_KEYS.AUTH_USER, JSON.stringify(authUser));

    const authScreen = document.getElementById('authScreen');
    if (authScreen) authScreen.classList.add('hidden');

    showToast('Local Profile Active', 'Connected to private workspace.');
  }

  function handleSignOut() {
    if (confirm('Sign out from Cosmos Controller on this device?')) {
      localStorage.removeItem(GLOBAL_KEYS.AUTH_USER);
      authUser = null;
      toggleModal('profileModal', false);
      const authScreen = document.getElementById('authScreen');
      if (authScreen) authScreen.classList.remove('hidden');
    }
  }

  // --- Multi-User Profile System (100% Device-Local & Private) ---
  function loadProfiles() {
    try {
      const saved = localStorage.getItem(GLOBAL_KEYS.PROFILES);
      if (saved) {
        profiles = JSON.parse(saved);
      } else {
        profiles = [
          {
            id: 'local_user_1',
            name: 'Yogesh',
            avatar: '👨‍💻',
            role: 'Developer / Technical',
            created: new Date().toISOString().slice(0, 10)
          }
        ];
        localStorage.setItem(GLOBAL_KEYS.PROFILES, JSON.stringify(profiles));
      }
    } catch (e) {
      profiles = [
        {
          id: 'local_user_1',
          name: 'Yogesh',
          avatar: '👨‍💻',
          role: 'Developer',
          created: new Date().toISOString().slice(0, 10)
        }
      ];
    }

    const savedActiveId = localStorage.getItem(GLOBAL_KEYS.ACTIVE_PROFILE);
    activeProfile = profiles.find(p => p.id === savedActiveId) || profiles[0];
    localStorage.setItem(GLOBAL_KEYS.ACTIVE_PROFILE, activeProfile.id);
  }

  function saveProfiles() {
    localStorage.setItem(GLOBAL_KEYS.PROFILES, JSON.stringify(profiles));
    localStorage.setItem(GLOBAL_KEYS.ACTIVE_PROFILE, activeProfile.id);
  }

  function switchProfile(profileId) {
    const target = profiles.find(p => p.id === profileId);
    if (!target) return;

    activeProfile = target;
    localStorage.setItem(GLOBAL_KEYS.ACTIVE_PROFILE, activeProfile.id);

    loadActiveProfileData();
    applyTheme();
    renderHeaderProfile();
    renderSidebarProfile();
    renderCategoryBadges();
    renderDashboard();
    renderNotifications();
    renderInbox();
    renderNotes();
    renderSettingsAppList();
    updateStats();
    closeAllTabs();

    toggleModal('profileModal', false);
    showToast('Profile Switched', `Active user is now ${activeProfile.name}.`);
  }

  function getProfileKey(suffix) {
    return `cosmos_profile_${activeProfile.id}_${suffix}`;
  }

  function loadActiveProfileData() {
    try {
      const savedApps = localStorage.getItem(getProfileKey('apps'));
      apps = savedApps ? JSON.parse(savedApps) : [...DEFAULT_APPS];

      const savedInbox = localStorage.getItem(getProfileKey('inbox'));
      inboxItems = savedInbox ? JSON.parse(savedInbox) : [...DEFAULT_INBOX_ITEMS];

      const savedNotifs = localStorage.getItem(getProfileKey('notifications'));
      notifications = savedNotifs ? JSON.parse(savedNotifs) : [...DEFAULT_NOTIFICATIONS];
    } catch (e) {
      apps = [...DEFAULT_APPS];
      inboxItems = [...DEFAULT_INBOX_ITEMS];
      notifications = [...DEFAULT_NOTIFICATIONS];
    }
  }

  function saveApps() {
    localStorage.setItem(getProfileKey('apps'), JSON.stringify(apps));
    renderCategoryBadges();
    renderDashboard();
    renderSettingsAppList();
    updateStats();
  }

  function saveInbox() {
    localStorage.setItem(getProfileKey('inbox'), JSON.stringify(inboxItems));
    renderInbox();
    updateStats();
  }

  function saveNotifications() {
    localStorage.setItem(getProfileKey('notifications'), JSON.stringify(notifications));
    renderNotifications();
    updateStats();
  }

  // --- Themes ---
  function applyTheme(themeName) {
    const savedTheme = themeName || localStorage.getItem(getProfileKey('theme')) || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    const selector = document.getElementById('themeSelector');
    if (selector) selector.value = savedTheme;
    localStorage.setItem(getProfileKey('theme'), savedTheme);
  }

  // --- Header & Sidebar Profile Rendering ---
  function renderHeaderProfile() {
    const nameEl = document.getElementById('headerProfileName');
    const avatarEl = document.getElementById('headerProfileAvatar');
    if (nameEl) nameEl.textContent = activeProfile.name;
    if (avatarEl) avatarEl.textContent = activeProfile.avatar || '👤';

    const greetingTitle = document.getElementById('greetingTitle');
    if (greetingTitle) {
      const hour = new Date().getHours();
      let timeGreeting = 'Good evening';
      if (hour < 12) timeGreeting = 'Good morning';
      else if (hour < 18) timeGreeting = 'Good afternoon';
      greetingTitle.textContent = `${timeGreeting}, ${activeProfile.name}!`;
    }

    const subtext = document.getElementById('userProfileSubtext');
    if (subtext) {
      subtext.textContent = `Private workspace for ${activeProfile.name} (${activeProfile.role || 'User'}). Connected to communications, YouTube, social media, and AI tools.`;
    }

    const inboxUser = document.getElementById('inboxDrawerUser');
    if (inboxUser) inboxUser.textContent = `${activeProfile.name}'s`;

    const notesUser = document.getElementById('notesDrawerUser');
    if (notesUser) notesUser.textContent = `${activeProfile.name}'s`;

    const settingsProfileName = document.getElementById('settingsCurrentProfileName');
    if (settingsProfileName) settingsProfileName.textContent = activeProfile.name;
  }

  function renderSidebarProfile() {
    const avatarEl = document.getElementById('dockProfileAvatar');
    const tooltipEl = document.getElementById('dockProfileTooltip');
    if (avatarEl) avatarEl.textContent = activeProfile.avatar || '👤';
    if (tooltipEl) tooltipEl.textContent = `User: ${activeProfile.name} (Click to Switch)`;
  }

  function renderProfilesModalList() {
    const container = document.getElementById('profilesListContainer');
    if (!container) return;

    container.innerHTML = '';

    profiles.forEach(p => {
      const card = document.createElement('div');
      card.className = `profile-card ${p.id === activeProfile.id ? 'active' : ''}`;

      card.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="font-size: 24px; width: 38px; height: 38px; border-radius: 50%; background: rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center;">
            ${p.avatar || '👤'}
          </div>
          <div>
            <div style="font-size: 14px; font-weight: 600; color: var(--text-primary);">
              ${escapeHtml(p.name)} ${p.id === activeProfile.id ? '<span style="font-size: 11px; color: var(--accent-success); font-weight: 500;">(Active)</span>' : ''}
            </div>
            <div style="font-size: 11px; color: var(--text-muted);">${escapeHtml(p.role || 'Private Profile')}</div>
          </div>
        </div>
        <div style="display: flex; gap: 6px; align-items: center;">
          ${p.id !== activeProfile.id ? `
            <button class="btn btn-secondary btn-switch" style="padding: 4px 10px; font-size: 11px;">Switch</button>
          ` : ''}
          ${profiles.length > 1 ? `
            <button class="card-action-btn delete-profile-btn" title="Delete Profile" style="color: var(--accent-danger);">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          ` : ''}
        </div>
      `;

      card.querySelector('.btn-switch')?.addEventListener('click', (e) => {
        e.stopPropagation();
        switchProfile(p.id);
      });

      card.querySelector('.delete-profile-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (confirm(`Delete profile "${p.name}" on this device?`)) {
          localStorage.removeItem(`cosmos_profile_${p.id}_apps`);
          localStorage.removeItem(`cosmos_profile_${p.id}_inbox`);
          localStorage.removeItem(`cosmos_profile_${p.id}_notes`);
          localStorage.removeItem(`cosmos_profile_${p.id}_notifications`);
          localStorage.removeItem(`cosmos_profile_${p.id}_theme`);

          profiles = profiles.filter(item => item.id !== p.id);
          saveProfiles();

          if (activeProfile.id === p.id) {
            switchProfile(profiles[0].id);
          } else {
            renderProfilesModalList();
          }
        }
      });

      card.addEventListener('click', () => {
        switchProfile(p.id);
      });

      container.appendChild(card);
    });
  }

  // --- Category Badges & Counts (Including Social Media) ---
  function renderCategoryBadges() {
    const totalCount = apps.length;
    const commCount = apps.filter(a => a.category === 'Communication').length;
    const aiCount = apps.filter(a => a.category === 'AI Assistants').length;
    const socialCount = apps.filter(a => a.category === 'Social Media').length;
    const workCount = apps.filter(a => a.category === 'Productivity').length;
    const pinnedCount = apps.filter(a => a.pinned).length;

    const pillAll = document.getElementById('pillCountAll');
    if (pillAll) pillAll.textContent = totalCount;

    const pillComm = document.getElementById('pillCountComm');
    if (pillComm) pillComm.textContent = commCount;

    const pillAI = document.getElementById('pillCountAI');
    if (pillAI) pillAI.textContent = aiCount;

    const pillSocial = document.getElementById('pillCountSocial');
    if (pillSocial) pillSocial.textContent = socialCount;

    const pillWork = document.getElementById('pillCountWork');
    if (pillWork) pillWork.textContent = workCount;

    const pillPinned = document.getElementById('pillCountPinned');
    if (pillPinned) pillPinned.textContent = pinnedCount;

    const totalAppsCount = document.getElementById('totalAppsCount');
    if (totalAppsCount) totalAppsCount.textContent = totalCount;
  }

  // --- Dashboard Rendering ---
  function renderDashboard() {
    const container = document.getElementById('appsSectionsContainer');
    if (!container) return;

    container.innerHTML = '';

    if (apps.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 48px 20px; color: var(--text-muted);">
          <i class="fa-solid fa-cube" style="font-size: 40px; margin-bottom: 12px; color: var(--accent-primary);"></i>
          <h3 style="color: var(--text-primary); font-size: 16px; margin-bottom: 6px;">No apps in your workspace</h3>
          <p style="font-size: 13px; margin-bottom: 16px;">You have removed all websites or haven't added any yet.</p>
          <button class="btn btn-primary" id="btnEmptyRestore"><i class="fa-solid fa-rotate-left"></i> Restore Default Apps</button>
        </div>
      `;
      document.getElementById('btnEmptyRestore')?.addEventListener('click', restoreDefaultApps);
      return;
    }

    let categoriesToShow = [];
    if (currentCategory === 'all') {
      categoriesToShow = ['Communication', 'AI Assistants', 'Social Media', 'Productivity', 'Custom'];
    } else if (currentCategory === 'pinned') {
      categoriesToShow = ['Pinned / Favorites'];
    } else {
      categoriesToShow = [currentCategory];
    }

    const categoryIcons = {
      'Communication': 'fa-comments',
      'AI Assistants': 'fa-wand-magic-sparkles',
      'Social Media': 'fa-brands fa-youtube',
      'Productivity': 'fa-briefcase',
      'Custom': 'fa-shapes',
      'Pinned / Favorites': 'fa-star'
    };

    let totalRendered = 0;

    categoriesToShow.forEach(cat => {
      let filtered = [];
      if (cat === 'Pinned / Favorites') {
        filtered = apps.filter(a => a.pinned);
      } else {
        filtered = apps.filter(a => (a.category || 'Custom') === cat);
      }

      if (filtered.length === 0) return;

      totalRendered += filtered.length;

      const section = document.createElement('div');
      section.className = 'category-section';
      section.style.marginBottom = '28px';

      section.innerHTML = `
        <div class="section-header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
          <div class="section-title" style="font-size: 16px; font-weight: 600; display: flex; align-items: center; gap: 8px;">
            <i class="fa-solid ${categoryIcons[cat] || 'fa-folder'}" style="color: var(--accent-primary);"></i>
            <span>${cat} (${filtered.length})</span>
          </div>
        </div>
        <div class="app-grid" id="grid-${cat.replace(/[^a-zA-Z0-9]/g, '-')}"></div>
      `;

      container.appendChild(section);

      const grid = section.querySelector(`#grid-${cat.replace(/[^a-zA-Z0-9]/g, '-')}`);

      filtered.forEach(app => {
        const card = createAppCard(app);
        grid.appendChild(card);
      });
    });

    if (totalRendered === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px; color: var(--text-muted); font-size: 13.5px;">
          No apps found under "${escapeHtml(currentCategory)}".
        </div>
      `;
    }
  }

  function createAppCard(app) {
    const card = document.createElement('div');
    card.className = 'app-card';
    card.style.setProperty('--app-color', app.color || '#6366F1');

    card.innerHTML = `
      <div class="app-card-top">
        <div class="app-icon-wrap" style="color: ${app.color || '#fff'}">
          <i class="${app.icon}"></i>
        </div>
        <div style="display: flex; align-items: center; gap: 6px;">
          ${app.badge ? `<span class="app-badge">${escapeHtml(app.badge)}</span>` : ''}
          <button class="card-action-btn delete-btn" data-action="delete-app" title="Remove website completely">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
      <div class="app-info">
        <h3>${escapeHtml(app.name)}</h3>
        <p>${escapeHtml(app.description || app.url)}</p>
      </div>
      <div class="app-card-actions">
        <button class="btn-open" data-action="open-intab" title="Open directly on tab itself">
          <i class="fa-solid fa-desktop"></i> Open In-Tab
        </button>
        <div style="display: flex; gap: 4px;">
          <button class="card-action-btn" data-action="popout" title="Pop out Companion Window">
            <i class="fa-solid fa-up-right-from-square"></i>
          </button>
          <button class="card-action-btn" data-action="toggle-pin" title="${app.pinned ? 'Unpin from favorites' : 'Pin to favorites'}">
            <i class="fa-solid fa-star" style="color: ${app.pinned ? '#ECB22E' : 'inherit'};"></i>
          </button>
        </div>
      </div>
    `;

    card.querySelector('[data-action="open-intab"]').addEventListener('click', (e) => {
      e.stopPropagation();
      openAppInTab(app.id);
    });

    card.querySelector('[data-action="popout"]').addEventListener('click', (e) => {
      e.stopPropagation();
      openCompanionWindow(app);
    });

    card.querySelector('[data-action="toggle-pin"]').addEventListener('click', (e) => {
      e.stopPropagation();
      app.pinned = !app.pinned;
      saveApps();
    });

    card.querySelector('[data-action="delete-app"]').addEventListener('click', (e) => {
      e.stopPropagation();
      removeAppCompletely(app.id);
    });

    card.addEventListener('click', () => {
      openAppInTab(app.id);
    });

    return card;
  }

  // --- Complete Website Removal ---
  function removeAppCompletely(appId) {
    const target = apps.find(a => a.id === appId);
    if (!target) return;

    if (confirm(`Are you sure you want to completely remove "${target.name}" from ${activeProfile.name}'s workspace?`)) {
      apps = apps.filter(a => a.id !== appId);
      closeTab(appId);
      saveApps();
      showToast('Website Removed', `"${target.name}" removed from workspace.`);
    }
  }

  function restoreDefaultApps() {
    if (confirm(`Restore all default apps (including YouTube, WhatsApp, Gemini) for ${activeProfile.name}?`)) {
      apps = [...DEFAULT_APPS];
      saveApps();
      showToast('Catalog Restored', 'All default apps have been restored.');
    }
  }

  // ==========================================================================
  // NOTIFICATIONS CENTER & LIVE AUTOMATED ALERTS
  // ==========================================================================
  function renderNotifications() {
    const list = document.getElementById('notificationsList');
    if (!list) return;

    list.innerHTML = '';

    const unreadCount = notifications.filter(n => n.unread).length;

    // Update notification badges
    const dockBadge = document.getElementById('dockNotifBadge');
    const headerBadge = document.getElementById('headerNotifBadge');
    const totalNotifs = document.getElementById('totalNotifsCount');
    const counterText = document.getElementById('unreadNotifsCounter');

    if (dockBadge) dockBadge.textContent = unreadCount;
    if (headerBadge) headerBadge.textContent = unreadCount;
    if (totalNotifs) totalNotifs.textContent = unreadCount;
    if (counterText) counterText.textContent = `${unreadCount} Unread`;

    if (notifications.length === 0) {
      list.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 32px 0; font-size: 13px;">
          <i class="fa-solid fa-bell-slash" style="font-size: 28px; margin-bottom: 8px; color: var(--text-muted);"></i>
          <p>No notifications right now.</p>
        </div>
      `;
      return;
    }

    notifications.forEach((notif) => {
      const card = document.createElement('div');
      card.className = `notif-card ${notif.unread ? 'unread' : ''}`;

      card.innerHTML = `
        ${notif.unread ? '<div class="notif-unread-dot"></div>' : ''}
        <div class="notif-icon-wrap" style="color: ${notif.color || 'var(--accent-primary)'};">
          <i class="${notif.icon || 'fa-solid fa-bell'}"></i>
        </div>
        <div style="flex: 1;">
          <div class="notif-title">${escapeHtml(notif.title)}</div>
          <div class="notif-msg">${escapeHtml(notif.message)}</div>
          <div class="notif-time"><i class="fa-regular fa-clock"></i> ${escapeHtml(notif.time || 'Just now')}</div>
        </div>
      `;

      card.addEventListener('click', () => {
        notif.unread = false;
        saveNotifications();
        if (notif.appId) {
          openAppInTab(notif.appId);
          toggleDrawer('notificationsDrawer', false);
        }
      });

      list.appendChild(card);
    });
  }

  function addNotification(notifData) {
    const newNotif = {
      id: 'notif-' + Date.now(),
      appId: notifData.appId || 'system',
      appName: notifData.appName || 'Cosmos',
      icon: notifData.icon || 'fa-solid fa-bell',
      color: notifData.color || '#6366F1',
      title: notifData.title || 'New Event Alert',
      message: notifData.message || 'Something happened in your workspace.',
      time: 'Just now',
      unread: true,
      type: notifData.type || 'alert'
    };

    notifications.unshift(newNotif);
    saveNotifications();

    // Show live corner toast popup
    showToast(newNotif.title, newNotif.message, newNotif.icon, newNotif.color);
    playNotificationChime();
  }

  function showToast(title, message, icon = 'fa-solid fa-bell', color = '#6366F1') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-item';

    toast.innerHTML = `
      <div style="font-size: 20px; color: ${color};"><i class="${icon}"></i></div>
      <div style="flex: 1;">
        <div style="font-size: 13px; font-weight: 600; color: var(--text-primary);">${escapeHtml(title)}</div>
        <div style="font-size: 11.5px; color: var(--text-secondary); line-height: 1.3;">${escapeHtml(message)}</div>
      </div>
      <button class="card-action-btn" style="padding: 2px;" onclick="this.parentElement.remove()"><i class="fa-solid fa-xmark"></i></button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }
    }, 4500);
  }

  // Soft Web Audio synthesized notification chime
  function playNotificationChime() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  // Automated Event Simulator for real-time live events
  function startAutomatedEventSimulator() {
    const liveEventsPool = [
      {
        appId: 'youtube',
        appName: 'YouTube',
        icon: 'fa-brands fa-youtube',
        color: '#FF0000',
        title: 'YouTube Creator Alert',
        message: 'New video published: "Top AI Workflows for 2026".'
      },
      {
        appId: 'whatsapp',
        appName: 'WhatsApp',
        icon: 'fa-brands fa-whatsapp',
        color: '#25D366',
        title: 'WhatsApp Message',
        message: 'Team Lead: Meeting scheduled in 15 minutes.'
      },
      {
        appId: 'github',
        appName: 'GitHub',
        icon: 'fa-brands fa-github',
        color: '#F0F6FC',
        title: 'GitHub Alert',
        message: 'Repository build succeeded on main branch.'
      },
      {
        appId: 'gemini',
        appName: 'Google Gemini',
        icon: 'fa-solid fa-wand-magic-sparkles',
        color: '#4E88F5',
        title: 'Gemini Insight',
        message: 'Your weekly productivity summary is ready.'
      }
    ];

    // Trigger an event after 12s, then every 60s
    setTimeout(() => {
      if (liveNotifsEnabled) {
        addNotification(liveEventsPool[0]);
      }
    }, 12000);

    setInterval(() => {
      if (liveNotifsEnabled) {
        const randomIndex = Math.floor(Math.random() * liveEventsPool.length);
        addNotification(liveEventsPool[randomIndex]);
      }
    }, 65000);
  }

  // ==========================================================================
  // UNIVERSAL AI PROMPT DISPATCHER (Opens on Website Itself!)
  // ==========================================================================
  function setupAIPromptDispatcher() {
    const input = document.getElementById('aiPromptInput');
    const btnGemini = document.getElementById('btnSendPromptGemini');
    const btnChatGPT = document.getElementById('btnSendPromptChatGPT');
    const btnClaude = document.getElementById('btnSendPromptClaude');

    const aiViewer = document.getElementById('homepageAiViewer');
    const promptDisplay = document.getElementById('aiActivePromptDisplay');
    const statusTitle = document.getElementById('aiAssistantStatusTitle');
    const activeNameLabel = document.getElementById('activeAiNameLabel');
    const btnDirectOnSite = document.getElementById('btnAiDirectOnSite');

    function activateOnSiteAI(aiId) {
      currentActiveAiId = aiId;
      const text = (input?.value || '').trim();
      currentAiPromptText = text || 'Tell me what you can help me with today!';

      if (promptDisplay) {
        promptDisplay.textContent = `"${currentAiPromptText}"`;
      }

      const aiMeta = {
        'gemini': { name: 'Google Gemini', url: 'https://gemini.google.com', icon: 'fa-wand-magic-sparkles', color: '#4E88F5' },
        'chatgpt': { name: 'ChatGPT', url: 'https://chatgpt.com', icon: 'fa-brain', color: '#10A37F' },
        'claude': { name: 'Claude AI', url: 'https://claude.ai', icon: 'fa-sparkles', color: '#D97706' }
      };

      const selected = aiMeta[aiId] || aiMeta['gemini'];

      document.querySelectorAll('.ai-tab-btn').forEach(btn => {
        if (btn.dataset.aiId === aiId) btn.classList.add('active');
        else btn.classList.remove('active');
      });

      if (statusTitle) {
        statusTitle.innerHTML = `<i class="fa-solid ${selected.icon}" style="color: ${selected.color};"></i> ${selected.name} Active On-Site`;
      }
      if (activeNameLabel) {
        activeNameLabel.textContent = selected.name;
      }
      if (btnDirectOnSite) {
        btnDirectOnSite.href = selected.url;
      }

      if (aiViewer) {
        aiViewer.classList.add('active');
        aiViewer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    btnGemini?.addEventListener('click', () => activateOnSiteAI('gemini'));
    btnChatGPT?.addEventListener('click', () => activateOnSiteAI('chatgpt'));
    btnClaude?.addEventListener('click', () => activateOnSiteAI('claude'));

    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        activateOnSiteAI(currentActiveAiId || 'gemini');
      }
    });

    document.querySelectorAll('.ai-tab-btn').forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        activateOnSiteAI(tabBtn.dataset.aiId);
      });
    });

    document.getElementById('btnAiCopyToClipboard')?.addEventListener('click', () => {
      if (currentAiPromptText) {
        navigator.clipboard.writeText(currentAiPromptText);
        showToast('Copied!', 'Prompt copied to clipboard.');
      }
    });

    document.getElementById('btnAiSaveToScratchpad')?.addEventListener('click', () => {
      const area = document.getElementById('scratchpadArea');
      if (area && currentAiPromptText) {
        const timestamp = new Date().toLocaleTimeString();
        area.value = `${area.value}\n\n[Prompt ${timestamp}]: ${currentAiPromptText}`.trim();
        localStorage.setItem(getProfileKey('notes'), area.value);
        toggleDrawer('notesDrawer', true);
        showToast('Saved to Notes', 'Prompt saved to scratchpad.');
      }
    });

    document.getElementById('btnAiOpenWorkspaceTab')?.addEventListener('click', () => {
      openAppInTab(currentActiveAiId);
    });
    document.getElementById('btnAiOpenFullTab')?.addEventListener('click', () => {
      openAppInTab(currentActiveAiId);
    });

    document.getElementById('btnCloseAiViewer')?.addEventListener('click', () => {
      aiViewer?.classList.remove('active');
    });
  }

  // ==========================================================================
  // IN-TAB WORKSPACE BROWSER (Tabs at top, opens directly on the tab itself!)
  // ==========================================================================
  function openAppInTab(appId) {
    const app = apps.find(a => a.id === appId);
    if (!app) return;

    if (!openTabs.includes(appId)) {
      openTabs.push(appId);
    }
    activeTabId = appId;

    const dashboardView = document.getElementById('dashboardView');
    const intabWorkspace = document.getElementById('intabWorkspace');

    if (dashboardView) dashboardView.style.display = 'none';
    if (intabWorkspace) intabWorkspace.classList.add('active');

    renderWorkspaceTabs();
    renderActiveTabContent();
    updateActiveTabsBadge();
  }

  function showDashboard() {
    const dashboardView = document.getElementById('dashboardView');
    const intabWorkspace = document.getElementById('intabWorkspace');

    if (dashboardView) dashboardView.style.display = 'flex';
    if (intabWorkspace) intabWorkspace.classList.remove('active');
  }

  function closeTab(appId) {
    const index = openTabs.indexOf(appId);
    if (index !== -1) {
      openTabs.splice(index, 1);
    }

    if (activeTabId === appId) {
      if (openTabs.length > 0) {
        activeTabId = openTabs[Math.max(0, index - 1)];
      } else {
        activeTabId = null;
        showDashboard();
      }
    }

    renderWorkspaceTabs();
    renderActiveTabContent();
    updateActiveTabsBadge();
  }

  function closeAllTabs() {
    openTabs = [];
    activeTabId = null;
    showDashboard();
    updateActiveTabsBadge();
  }

  function updateActiveTabsBadge() {
    const badge = document.getElementById('activeTabsBadge');
    if (!badge) return;
    if (openTabs.length > 0) {
      badge.textContent = openTabs.length;
      badge.style.display = 'block';
    } else {
      badge.style.display = 'none';
    }
  }

  function renderWorkspaceTabs() {
    const tabBar = document.getElementById('workspaceTabBar');
    if (!tabBar) return;

    tabBar.querySelectorAll('.app-tab').forEach(t => t.remove());

    const newBtn = document.getElementById('btnNewWorkspaceTab');

    openTabs.forEach(appId => {
      const app = apps.find(a => a.id === appId);
      if (!app) return;

      const tab = document.createElement('div');
      tab.className = `app-tab ${appId === activeTabId ? 'active' : ''}`;

      tab.innerHTML = `
        <i class="${app.icon}" style="color: ${app.color || 'inherit'}; font-size: 13px;"></i>
        <span>${escapeHtml(app.name)}</span>
        <button class="tab-close-btn" title="Close tab"><i class="fa-solid fa-xmark"></i></button>
      `;

      tab.querySelector('.tab-close-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        closeTab(appId);
      });

      tab.addEventListener('click', () => {
        activeTabId = appId;
        renderWorkspaceTabs();
        renderActiveTabContent();
      });

      tabBar.insertBefore(tab, newBtn);
    });
  }

  function renderActiveTabContent() {
    const container = document.getElementById('intabFrameContainer');
    const urlDisplay = document.getElementById('activeAppUrlText');
    if (!container) return;

    if (!activeTabId) {
      container.innerHTML = '';
      return;
    }

    const app = apps.find(a => a.id === activeTabId);
    if (!app) return;

    if (urlDisplay) urlDisplay.textContent = app.url;

    container.innerHTML = `
      <div class="embed-fallback">
        <div class="fallback-icon">
          <i class="${app.icon}"></i>
        </div>
        <h3 class="fallback-title">${escapeHtml(app.name)} Workspace Ready</h3>
        <p class="fallback-desc">
          Ready to launch <strong>${escapeHtml(app.name)}</strong>. You can open it directly in this tab, as a floating companion side-panel, or in a full browser window.
        </p>
        <div class="fallback-buttons">
          <a href="${app.url}" class="btn btn-primary btn-direct-in-tab" target="_self">
            <i class="fa-solid fa-arrow-right-to-bracket"></i> Direct In-Tab Launch
          </a>
          <button class="btn btn-secondary btn-popout-companion">
            <i class="fa-solid fa-up-right-from-square"></i> Pop out Companion Window
          </button>
          <a href="${app.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Open in New Tab
          </a>
        </div>
      </div>
    `;

    container.querySelector('.btn-popout-companion')?.addEventListener('click', () => {
      openCompanionWindow(app);
    });

    const btnDirect = document.getElementById('btnDirectTabLaunch');
    if (btnDirect) {
      btnDirect.onclick = () => {
        window.location.href = app.url;
      };
    }

    const btnPopout = document.getElementById('btnPopoutTabCompanion');
    if (btnPopout) {
      btnPopout.onclick = () => openCompanionWindow(app);
    }

    const btnOpenExternal = document.getElementById('btnOpenInBrowserTab');
    if (btnOpenExternal) {
      btnOpenExternal.onclick = () => window.open(app.url, '_blank');
    }

    const btnReload = document.getElementById('btnReloadTabFrame');
    if (btnReload) {
      btnReload.onclick = () => renderActiveTabContent();
    }
  }

  // --- Companion Window Launcher ---
  function openCompanionWindow(app) {
    const width = 540;
    const height = 760;
    const left = window.screen.availWidth - width - 20;
    const top = 60;

    const windowFeatures = `width=${width},height=${height},left=${left},top=${top},status=no,menubar=no,toolbar=no,location=no,resizable=yes,scrollbars=yes`;

    const win = window.open(app.url, `cosmos_${app.id}`, windowFeatures);
    if (win) {
      win.focus();
      companionWindows[app.id] = win;
    } else {
      window.open(app.url, '_blank');
    }
  }

  // --- Universal Inbox Logic ---
  function renderInbox() {
    const list = document.getElementById('inboxList');
    if (!list) return;

    list.innerHTML = '';

    const pending = inboxItems.filter(i => !i.completed);
    const badge = document.getElementById('inboxBadge');
    if (badge) badge.textContent = pending.length;

    if (inboxItems.length === 0) {
      list.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 24px 0; font-size: 13px;">
          <i class="fa-solid fa-clipboard-check" style="font-size: 28px; margin-bottom: 8px; color: var(--accent-success);"></i>
          <p>Inbox is all clear for ${escapeHtml(activeProfile.name)}!</p>
        </div>
      `;
      return;
    }

    inboxItems.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = `inbox-card ${item.completed ? 'completed' : ''}`;

      card.innerHTML = `
        <input type="checkbox" class="inbox-check" ${item.completed ? 'checked' : ''}>
        <div class="inbox-body">
          <div class="inbox-title">${escapeHtml(item.title)}</div>
          <div class="inbox-meta">
            <span class="inbox-tag ${item.priority || 'medium'}">${escapeHtml(item.priority || 'med')}</span>
            ${item.dueDate ? `<span><i class="fa-regular fa-clock"></i> ${escapeHtml(item.dueDate)}</span>` : ''}
          </div>
        </div>
        <button class="card-action-btn delete-inbox-btn" style="color: var(--text-muted);" title="Delete task">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      `;

      card.querySelector('.inbox-check').addEventListener('change', (e) => {
        item.completed = e.target.checked;
        saveInbox();
      });

      card.querySelector('.delete-inbox-btn').addEventListener('click', () => {
        inboxItems.splice(index, 1);
        saveInbox();
      });

      list.appendChild(card);
    });
  }

  // --- Quick Scratchpad Notes Logic ---
  function renderNotes() {
    const area = document.getElementById('scratchpadArea');
    const status = document.getElementById('scratchpadStatus');
    if (!area) return;

    area.value = localStorage.getItem(getProfileKey('notes')) || '';

    let timeout = null;
    area.oninput = () => {
      if (status) status.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving...';
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        localStorage.setItem(getProfileKey('notes'), area.value);
        if (status) status.innerHTML = '<i class="fa-solid fa-check"></i> Saved locally';
      }, 400);
    };

    const clearBtn = document.getElementById('btnClearNotes');
    if (clearBtn) {
      clearBtn.onclick = () => {
        if (confirm(`Clear all notes in ${activeProfile.name}'s scratchpad?`)) {
          area.value = '';
          localStorage.removeItem(getProfileKey('notes'));
          if (status) status.innerHTML = '<i class="fa-solid fa-check"></i> Cleared';
        }
      };
    }
  }

  // --- Settings Apps Catalog & Removal Manager ---
  function renderSettingsAppList(searchTerm = '') {
    const list = document.getElementById('settingsAppsList');
    if (!list) return;

    list.innerHTML = '';

    const term = searchTerm.toLowerCase().trim();
    const filtered = apps.filter(a => 
      a.name.toLowerCase().includes(term) || 
      (a.category && a.category.toLowerCase().includes(term))
    );

    if (filtered.length === 0) {
      list.innerHTML = `
        <div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 13px;">
          No matching websites found.
        </div>
      `;
      return;
    }

    filtered.forEach((app) => {
      const row = document.createElement('div');
      row.className = 'app-setting-item';

      row.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
          <i class="${app.icon}" style="color: ${app.color || '#fff'}; font-size: 16px; width: 20px; text-align: center;"></i>
          <div>
            <div style="font-size: 13px; font-weight: 500; color: var(--text-primary);">${escapeHtml(app.name)}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${escapeHtml(app.category || 'General')} &bull; ${escapeHtml(app.url)}</div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <label style="font-size: 12px; display: flex; align-items: center; gap: 4px; cursor: pointer; color: var(--text-secondary);">
            <input type="checkbox" class="pin-toggle" ${app.pinned ? 'checked' : ''}> Pin
          </label>
          <button class="btn btn-danger btn-remove-site" style="padding: 3px 8px; font-size: 11px;" title="Completely remove website from workspace">
            <i class="fa-solid fa-trash-can"></i> Remove
          </button>
        </div>
      `;

      row.querySelector('.pin-toggle').addEventListener('change', (e) => {
        app.pinned = e.target.checked;
        saveApps();
      });

      row.querySelector('.btn-remove-site').addEventListener('click', () => {
        removeAppCompletely(app.id);
      });

      list.appendChild(row);
    });
  }

  // --- Pomodoro Timer ---
  function initPomodoro() {
    const miniDisplay = document.getElementById('miniTimerText');
    const bigDisplay = document.getElementById('pomodoroBigTime');

    function updateDisplay() {
      const m = String(Math.floor(pomoSeconds / 60)).padStart(2, '0');
      const s = String(pomoSeconds % 60).padStart(2, '0');
      const timeStr = `${m}:${s}`;
      if (miniDisplay) miniDisplay.textContent = timeStr;
      if (bigDisplay) bigDisplay.textContent = timeStr;
    }

    document.getElementById('btnStartPomodoro')?.addEventListener('click', () => {
      if (pomoRunning) return;
      pomoRunning = true;
      pomoTimer = setInterval(() => {
        if (pomoSeconds > 0) {
          pomoSeconds--;
          updateDisplay();
        } else {
          clearInterval(pomoTimer);
          pomoRunning = false;
          addNotification({
            appId: 'pomodoro',
            appName: 'Focus Timer',
            icon: 'fa-solid fa-stopwatch',
            color: '#06B6D4',
            title: 'Pomodoro Completed!',
            message: 'Great focus session! Time to take a 5-minute break.'
          });
        }
      }, 1000);
    });

    document.getElementById('btnPausePomodoro')?.addEventListener('click', () => {
      clearInterval(pomoTimer);
      pomoRunning = false;
    });

    document.getElementById('btnResetPomodoro')?.addEventListener('click', () => {
      clearInterval(pomoTimer);
      pomoRunning = false;
      pomoSeconds = 25 * 60;
      updateDisplay();
    });

    document.getElementById('btnSetPomo25')?.addEventListener('click', () => {
      clearInterval(pomoTimer);
      pomoRunning = false;
      pomoSeconds = 25 * 60;
      updateDisplay();
    });

    document.getElementById('btnSetPomo5')?.addEventListener('click', () => {
      clearInterval(pomoTimer);
      pomoRunning = false;
      pomoSeconds = 5 * 60;
      updateDisplay();
    });

    document.getElementById('btnSetPomo15')?.addEventListener('click', () => {
      clearInterval(pomoTimer);
      pomoRunning = false;
      pomoSeconds = 15 * 60;
      updateDisplay();
    });

    updateDisplay();
  }

  // --- Command Palette (Ctrl+K) ---
  function openPalette() {
    const modal = document.getElementById('paletteModal');
    const input = document.getElementById('paletteSearchInput');
    if (!modal || !input) return;

    modal.classList.add('show');
    input.value = '';
    renderPaletteResults('');
    setTimeout(() => input.focus(), 50);
  }

  function closePalette() {
    const modal = document.getElementById('paletteModal');
    if (modal) modal.classList.remove('show');
  }

  function renderPaletteResults(query) {
    const container = document.getElementById('paletteResults');
    if (!container) return;

    const q = query.toLowerCase().trim();
    const matches = apps.filter(a => 
      a.name.toLowerCase().includes(q) || 
      (a.category && a.category.toLowerCase().includes(q)) ||
      (a.description && a.description.toLowerCase().includes(q))
    );

    container.innerHTML = '';

    if (matches.length === 0) {
      container.innerHTML = `
        <div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 13px;">
          No matching apps found for "${escapeHtml(query)}"
        </div>
      `;
      return;
    }

    matches.forEach(app => {
      const item = document.createElement('div');
      item.className = 'palette-item';
      item.innerHTML = `
        <div class="palette-item-left" style="display: flex; align-items: center; gap: 12px;">
          <i class="${app.icon}" style="color: ${app.color || 'var(--accent-primary)'}; font-size: 18px; width: 24px; text-align: center;"></i>
          <div>
            <div style="font-size: 14px; font-weight: 500; color: var(--text-primary);">${escapeHtml(app.name)}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${escapeHtml(app.category || '')} &bull; ${escapeHtml(app.url)}</div>
          </div>
        </div>
        <kbd style="font-size: 10px; background: rgba(255,255,255,0.08); padding: 2px 6px; border-radius: 4px; color: var(--text-secondary);">Open In-Tab</kbd>
      `;

      item.addEventListener('click', () => {
        closePalette();
        openAppInTab(app.id);
      });

      container.appendChild(item);
    });
  }

  // --- Modal & Drawer Helpers ---
  function toggleModal(modalId, show) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    if (show) modal.classList.add('show');
    else modal.classList.remove('show');
  }

  function toggleDrawer(drawerId, show) {
    const drawer = document.getElementById(drawerId);
    if (!drawer) return;
    if (show === undefined) drawer.classList.toggle('open');
    else if (show) drawer.classList.add('open');
    else drawer.classList.remove('open');
  }

  function updateStats() {
    const totalAppsCount = document.getElementById('totalAppsCount');
    if (totalAppsCount) totalAppsCount.textContent = apps.length;

    const pendingInboxCount = document.getElementById('pendingInboxCount');
    if (pendingInboxCount) {
      const count = inboxItems.filter(i => !i.completed).length;
      pendingInboxCount.textContent = count;
    }

    const totalNotifs = document.getElementById('totalNotifsCount');
    if (totalNotifs) {
      totalNotifs.textContent = notifications.filter(n => n.unread).length;
    }
  }

  // --- Event Listeners Setup ---
  function setupEventListeners() {
    // Authentication Buttons
    document.getElementById('btnGoogleSignIn')?.addEventListener('click', handleGoogleLogin);
    document.getElementById('btnGuestSignIn')?.addEventListener('click', handleGuestLogin);
    document.getElementById('btnSignOutAccount')?.addEventListener('click', handleSignOut);

    document.getElementById('btnHome')?.addEventListener('click', showDashboard);
    document.getElementById('btnBackToDashboard')?.addEventListener('click', showDashboard);
    document.getElementById('btnOmniSearch')?.addEventListener('click', openPalette);

    // Top Category Pills (Communication, AI, Social Media, Work, Favorites)
    document.querySelectorAll('#categoryPillsContainer .category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#categoryPillsContainer .category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category || 'all';

        document.querySelectorAll('[data-sidebar-filter]').forEach(sb => {
          if (sb.dataset.sidebarFilter === currentCategory) sb.classList.add('active');
          else sb.classList.remove('active');
        });

        showDashboard();
        renderDashboard();
      });
    });

    // Sidebar Category Hubs
    document.querySelectorAll('[data-sidebar-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-sidebar-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.sidebarFilter || 'all';

        document.querySelectorAll('#categoryPillsContainer .category-btn').forEach(pb => {
          if (pb.dataset.category === currentCategory) pb.classList.add('active');
          else pb.classList.remove('active');
        });

        showDashboard();
        renderDashboard();
      });
    });

    // Notifications Center Triggers (Sidebar & Header)
    const openNotifications = () => {
      toggleDrawer('notificationsDrawer', true);
    };
    document.getElementById('btnHeaderNotifs')?.addEventListener('click', openNotifications);
    document.getElementById('btnToggleNotifsDock')?.addEventListener('click', openNotifications);
    document.getElementById('btnCloseNotifs')?.addEventListener('click', () => toggleDrawer('notificationsDrawer', false));

    document.getElementById('btnMarkAllNotifsRead')?.addEventListener('click', () => {
      notifications.forEach(n => n.unread = false);
      saveNotifications();
      showToast('Marked as Read', 'All notifications marked as read.');
    });

    document.getElementById('btnClearAllNotifs')?.addEventListener('click', () => {
      if (confirm('Clear all notifications?')) {
        notifications = [];
        saveNotifications();
      }
    });

    // User Profile Switcher
    const openProfileModal = () => {
      renderProfilesModalList();
      toggleModal('profileModal', true);
    };
    document.getElementById('btnHeaderProfile')?.addEventListener('click', openProfileModal);
    document.getElementById('btnDockProfile')?.addEventListener('click', openProfileModal);
    document.getElementById('btnCloseProfileModal')?.addEventListener('click', () => toggleModal('profileModal', false));
    document.getElementById('btnDoneProfileModal')?.addEventListener('click', () => toggleModal('profileModal', false));

    // Create New Profile
    document.getElementById('btnCreateProfile')?.addEventListener('click', () => {
      const nameInput = document.getElementById('newProfileName');
      const avatarSelect = document.getElementById('newProfileAvatar');
      const name = (nameInput?.value || '').trim();
      if (!name) {
        alert('Please enter a profile name.');
        return;
      }

      const newId = 'local_user_' + Date.now();
      const newProf = {
        id: newId,
        name: name,
        avatar: avatarSelect ? avatarSelect.value : '👤',
        role: 'Private User Profile',
        created: new Date().toISOString().slice(0, 10)
      };

      profiles.push(newProf);
      saveProfiles();
      nameInput.value = '';
      switchProfile(newId);
    });

    // In-Tab Workspace New Tab Button
    document.getElementById('btnNewWorkspaceTab')?.addEventListener('click', openPalette);
    document.getElementById('btnToggleTabsView')?.addEventListener('click', () => {
      if (openTabs.length > 0) {
        openAppInTab(openTabs[0]);
      } else {
        showDashboard();
      }
    });

    // Drawers
    document.getElementById('btnToggleInbox')?.addEventListener('click', () => toggleDrawer('inboxDrawer'));
    document.getElementById('btnCloseInbox')?.addEventListener('click', () => toggleDrawer('inboxDrawer', false));

    document.getElementById('btnToggleNotes')?.addEventListener('click', () => toggleDrawer('notesDrawer'));
    document.getElementById('btnCloseNotes')?.addEventListener('click', () => toggleDrawer('notesDrawer', false));

    document.getElementById('btnTogglePomodoro')?.addEventListener('click', () => toggleDrawer('pomodoroDrawer'));
    document.getElementById('miniPomodoroDisplay')?.addEventListener('click', () => toggleDrawer('pomodoroDrawer'));
    document.getElementById('btnClosePomodoro')?.addEventListener('click', () => toggleDrawer('pomodoroDrawer', false));

    // Add Custom App Modal
    document.getElementById('btnAddCustomApp')?.addEventListener('click', () => toggleModal('customAppModal', true));
    document.getElementById('btnCloseCustomAppModal')?.addEventListener('click', () => toggleModal('customAppModal', false));
    document.getElementById('btnCancelCustomApp')?.addEventListener('click', () => toggleModal('customAppModal', false));
    document.getElementById('btnSaveCustomApp')?.addEventListener('click', handleSaveCustomApp);

    // Settings Modal
    document.getElementById('btnOpenSettings')?.addEventListener('click', () => {
      renderSettingsAppList();
      toggleModal('settingsModal', true);
    });
    document.getElementById('btnCloseSettingsModal')?.addEventListener('click', () => toggleModal('settingsModal', false));
    document.getElementById('btnDoneSettings')?.addEventListener('click', () => toggleModal('settingsModal', false));
    document.getElementById('btnRestoreDefaultApps')?.addEventListener('click', restoreDefaultApps);

    // Live notifs toggle
    document.getElementById('toggleLiveNotifs')?.addEventListener('change', (e) => {
      liveNotifsEnabled = e.target.checked;
    });

    // Search in settings
    document.getElementById('settingsSearchApp')?.addEventListener('input', (e) => {
      renderSettingsAppList(e.target.value);
    });

    // Theme selector
    document.getElementById('themeSelector')?.addEventListener('change', (e) => {
      applyTheme(e.target.value);
    });

    // Command palette search
    document.getElementById('paletteSearchInput')?.addEventListener('input', (e) => {
      renderPaletteResults(e.target.value);
    });

    // Inbox Add
    document.getElementById('btnAddInboxItem')?.addEventListener('click', handleAddInboxItem);
    document.getElementById('newInboxInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleAddInboxItem();
    });

    // Backup & Restore
    document.getElementById('btnExportConfig')?.addEventListener('click', handleExportConfig);
    document.getElementById('importConfigFile')?.addEventListener('change', handleImportConfig);
    document.getElementById('btnResetConfig')?.addEventListener('click', handleResetConfig);

    setupAIPromptDispatcher();
  }

  // --- Handlers ---
  function handleAddInboxItem() {
    const input = document.getElementById('newInboxInput');
    const prioritySelect = document.getElementById('newInboxPriority');
    const text = (input?.value || '').trim();
    if (!text) return;

    inboxItems.unshift({
      id: 'inbox-' + Date.now(),
      title: text,
      priority: prioritySelect ? prioritySelect.value : 'medium',
      completed: false,
      dueDate: 'Today'
    });

    input.value = '';
    saveInbox();
    showToast('Task Added', text);
  }

  function handleSaveCustomApp() {
    const nameInput = document.getElementById('customAppName');
    const urlInput = document.getElementById('customAppUrl');
    const catInput = document.getElementById('customAppCategory');
    const colorInput = document.getElementById('customAppColor');
    const descInput = document.getElementById('customAppDesc');

    const name = (nameInput?.value || '').trim();
    let url = (urlInput?.value || '').trim();

    if (!name || !url) {
      alert('Please provide both an App Name and a valid Web URL.');
      return;
    }

    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }

    const newApp = {
      id: 'custom-' + Date.now(),
      name: name,
      category: catInput ? catInput.value : 'Custom',
      url: url,
      icon: 'fa-solid fa-globe',
      color: colorInput ? colorInput.value : '#6366F1',
      description: (descInput?.value || '').trim() || url,
      pinned: true
    };

    apps.push(newApp);
    saveApps();

    nameInput.value = '';
    urlInput.value = '';
    if (descInput) descInput.value = '';
    toggleModal('customAppModal', false);
    showToast('App Connected', `"${newApp.name}" is ready in your workspace.`);
  }

  function handleExportConfig() {
    const configData = {
      version: '3.0',
      profile: activeProfile,
      exportedAt: new Date().toISOString(),
      apps: apps,
      inbox: inboxItems,
      notifications: notifications,
      theme: localStorage.getItem(getProfileKey('theme')) || 'dark'
    };

    const blob = new Blob([JSON.stringify(configData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cosmos-controller-${activeProfile.id}-backup.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportConfig(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.apps && Array.isArray(data.apps)) {
          apps = data.apps;
          saveApps();
        }
        if (data.inbox && Array.isArray(data.inbox)) {
          inboxItems = data.inbox;
          saveInbox();
        }
        if (data.notifications && Array.isArray(data.notifications)) {
          notifications = data.notifications;
          saveNotifications();
        }
        if (data.theme) {
          applyTheme(data.theme);
        }
        showToast('Data Imported', `Data restored for ${activeProfile.name}!`);
      } catch (err) {
        alert('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  }

  function handleResetConfig() {
    if (confirm(`Reset all workspace data, removed websites, and notes for ${activeProfile.name}?`)) {
      localStorage.removeItem(getProfileKey('apps'));
      localStorage.removeItem(getProfileKey('inbox'));
      localStorage.removeItem(getProfileKey('notes'));
      localStorage.removeItem(getProfileKey('notifications'));
      localStorage.removeItem(getProfileKey('theme'));
      loadActiveProfileData();
      saveApps();
      saveInbox();
      saveNotifications();
      applyTheme('dark');
      location.reload();
    }
  }

  // --- Keyboard Shortcuts ---
  function setupKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Ctrl+K: Command Palette
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openPalette();
      }
      // Ctrl+I: Toggle Inbox
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'i') {
        e.preventDefault();
        toggleDrawer('inboxDrawer');
      }
      // Ctrl+N: Toggle Notes
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        toggleDrawer('notesDrawer');
      }
      // ESC: Close Modals or Drawers
      else if (e.key === 'Escape') {
        closePalette();
        toggleModal('customAppModal', false);
        toggleModal('settingsModal', false);
        toggleModal('profileModal', false);
        toggleDrawer('inboxDrawer', false);
        toggleDrawer('notesDrawer', false);
        toggleDrawer('pomodoroDrawer', false);
        toggleDrawer('notificationsDrawer', false);
      }
    });
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Boot
  document.addEventListener('DOMContentLoaded', init);

})();
