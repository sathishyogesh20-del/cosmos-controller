# Cosmos Controller — Unified Communication, Social Media & AI Workspace

> A multi-user, zero-tab-clutter unified web workspace connecting all your communication sites, social media (YouTube), AI assistants, and work tools in one dashboard with live automated event notifications and Google authentication. Works on **localhost** and is 100% ready for **GitHub Pages**.

![Cosmos Controller](https://img.shields.io/badge/Cosmos%20Controller-v3.0.0-6366f1?style=for-the-badge)
![Auth](https://img.shields.io/badge/Authentication-Google%20Sign--In-4285F4?style=for-the-badge)
![Status](https://img.shields.io/badge/Deployment-GitHub%20Pages%20Ready-10b981?style=for-the-badge)
![Notifications](https://img.shields.io/badge/Live%20Alerts-Automated%20Notifications-F59E0B?style=for-the-badge)

---

## 🌟 What's New in v3.0

1. **🔐 Google Sign-In & Persistent Authentication**:
   - Built-in **"Continue with Google"** authentication card.
   - **Persistent Login**: If you are already logged in on your browser, Cosmos Controller bypasses the sign-in screen and opens your workspace directly!
   - Sign Out and Switch Account options anytime from the profile menu.

2. **📱 New "Social Media" Hub (YouTube & More)**:
   - Dedicated **Social Media Hub** category on the sidebar and top navigation pills.
   - **YouTube** included by default (`https://www.youtube.com`) with instant In-Tab playback.
   - Also includes Instagram, X (Twitter), LinkedIn, and Reddit.

3. **🔔 Automated Real-Time Notifications & Live Alerts**:
   - **Notification Bell** on both the **Sidebar Dock** and **Top Header** with live unread badge counters.
   - Automated event alerts from connected apps (YouTube uploads, WhatsApp chats, GitHub commits/PRs, due tasks).
   - Real-time **Floating Toast Popups** in the corner with a soft notification chime.
   - Clicking any notification automatically opens that app directly in the In-Tab workspace.

4. **🤖 On-Site Universal AI Prompt Launcher**:
   - Prompt launcher runs directly on the homepage with instant tab switching between **Gemini**, **ChatGPT**, and **Claude** with zero external popups or window jumps.

5. **👥 100% Private Device-Isolated Profiles**:
   - Profiles, removed websites, custom apps, scratchpad notes, and inbox tasks are stored strictly in your local browser `localStorage`. No user data leaks across devices or GitHub Pages visitors.

---

## 🚀 How to Run on Localhost

### Option 1: Direct Browser Launch (Easiest)
Simply double click [`index.html`](file:///C:/Users/LENOVO/cosmos-controller/index.html) in your browser.

### Option 2: Local HTTP Server (Python)
```bash
cd cosmos-controller
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

---

## 🌐 How to Deploy to GitHub Pages (Step-by-Step)

```bash
cd cosmos-controller
git init
git add .
git commit -m "Cosmos Controller v3.0 with Google Auth, Social Media & Live Notifications"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/cosmos-controller.git
git push -u origin main
```

On GitHub $\rightarrow$ **Settings** $\rightarrow$ **Pages** $\rightarrow$ select **GitHub Actions** (or `main` branch). Your site will be live at:
`https://<YOUR_GITHUB_USERNAME>.github.io/cosmos-controller/`

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>Ctrl</kbd> + <kbd>K</kbd> | Open Command Palette & App Search |
| <kbd>Ctrl</kbd> + <kbd>I</kbd> | Toggle Universal Inbox & Tasks Drawer |
| <kbd>Ctrl</kbd> + <kbd>N</kbd> | Toggle Private Scratchpad Notes Drawer |
| <kbd>Esc</kbd> | Close open drawers, modals, or return to dashboard |

---

## 📂 Project Structure

```text
cosmos-controller/
├── index.html                   # Main dashboard, Auth overlay, In-Tab browser & SPA
├── styles.css                   # Glassmorphism design, auth modal & notifications styling
├── app.js                       # Auth engine, live notifications simulator & router
├── apps-config.js               # App catalog (Communications, AI, Social Media, Tools)
├── manifest.json                # PWA manifest for desktop app installation
├── sw.js                        # Offline service worker
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions automated deployment
└── README.md                    # Full documentation & setup guide
```
