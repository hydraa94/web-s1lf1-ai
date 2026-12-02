# AGENTS.md

## Project
Single-page website that introduces **S1LF1** to a teacher.
S1LF1 = *Sistem Interaktif, Logis, Fleksibel, dan Inteligent*: a voice-activated personal AI assistant for Windows.
The audience is not necessarily technical, so clarity beats clever wording. Always write **S1LF1** (never "Jarvis").
Language: Indonesian (English only for technical terms).

## Page structure
One page, these sections in this order. Do not add more:
1. Hero  2. Features  3. Demo  4. How it works  5. Tech  6. Download  7. Footer

A minimal top header is allowed (not a section): S1LF1 name, anchor links, theme toggle. No Download button in it.

### 1. Hero
- Large, spacious, centered jumbotron following the layout of the DeepSeek Harness reference screenshots I attach in chat: name, one-line plain introduction, Download button, then one real app screenshot below.
- Restrained dark navy/blue atmosphere with a subtle soft glow. Clean and readable, not a literal copy.
- The hero keeps its dark look in both themes. Light/dark applies to the sections below.
- Screenshot: `assets/images/hero.png`, supplied by me. Until it exists, show a clearly marked `TODO` placeholder. Never fabricate app UI. The reference screenshots are design references only, never product media.
- Do not repeat the hero screenshot anywhere else.

### 2. Features
- A simple semantic table: capability | short explanation for a non-technical reader.
- No feature-card grid, fake previews, or decorative illustrations.
- On mobile, the table becomes stacked rows without horizontal page overflow.

### 3. Demo
- Only real screenshots/GIF/short video I supply, in `assets/media/`, each with a short factual caption.
- Until supplied, show a clearly marked `TODO` placeholder. Never invent conversations, screens, or results.

### 4. How it works
Use only this confirmed flow:
1. You speak (wake word) or type a command.
2. The AI model you connected decides whether it needs a tool.
3. S1LF1 runs the tool (open an app, search, set a reminder...). Risky actions ask for your approval first (setting: ask / allow / deny).
4. S1LF1 replies in text and voice with the real result. A Stop button cancels a running request.
Mark anything else as `TODO`.

### 5. Tech
Plain-language stack and requirements from the facts below.

### 6. Download
Exactly two Download buttons: one in the Hero, one here. Plain `<a download>` links with the same `href`.
- `href` = `TODO_DOWNLOAD_URL` until I give the real URL. Never invent one. An external URL may ignore `download`; do not add JS to fix it.
- Show beside the button:
  - Windows 10/11, 64-bit
  - Portable ZIP (extract and run, no install, no admin rights)
  - You need your own AI model API key (entered in Settings on first run)
  - Needs the Microsoft Edge WebView2 runtime (already on Windows 11 and current Windows 10)
  - "Unsigned, so SmartScreen may warn: More info, then Run anyway."
- No fake download counts, ratings, dates, or version numbers.

### 7. Footer
Minimal. Only details I provide. Author/school name: `TODO`. No invented links or socials.

## Facts (single source of truth)
Describe only what is here or in material I supply. If something is missing, use a marked `TODO` or omit it.

### Capabilities
- Voice and typed commands: wake word, Indonesian and English, spoken replies.
- Opens/closes apps; scans and indexes installed apps.
- File management, volume control, screenshots, PowerShell commands.
- Reminders: relative, absolute, recurring; they survive restarts.
- Internet search (Tavily or Serper) and reading web pages.
- Browser and desktop automation, with approval prompts for risky actions.
- Floating companion character with its own chat popover.
- Persistent local chat history: search, pin, rename, delete.
- Appearance presets: Solid, Frosted, Transparent.
- Bring your own model via an OpenAI-compatible endpoint: OpenAI, Gemini, Groq, OpenRouter, or a local model.
- Privacy: API keys in Windows Credential Manager; chat history and settings stored locally next to the app.

### Technology
Python, PyWebView, Vite, TypeScript. Windows 10/11 64-bit only. Portable ZIP or installer.

### Limits (state honestly)
- Windows only.
- Speech recognition and the default voice need internet. Typed commands for local tasks still work offline.
- The AI model needs internet unless you use a local model. Messages go to the provider you choose, and the default voice sends reply text to Microsoft's online speech service.
- Never imply it is fully offline or fully private.

### Never mention
WhatsApp/Discord control, Telegram, screen reading, Anthropic as a provider, tool counts, any version number unless I give one.

## Folder structure
```text
project-root/
├── AGENTS.md
├── index.html
├── css/styles.css
├── js/main.js
└── assets/
    ├── images/   (hero.png)
    └── media/    (demo files)
```
- Lowercase, hyphenated filenames. Relative paths only.
- Add no other files or folders unless I ask.

## Implementation
- Plain HTML, CSS, minimal vanilla JS. No framework, build step, package manager, library, or backend. No `node_modules` or tooling config.
- Must work by double-clicking `index.html`. No external requests except an optional Google Font (prefer a system font stack).
- Semantic HTML, alt text, keyboard-friendly controls, visible focus states.
- Content and download links must work without JavaScript.
- No analytics, cookies, or tracking.

## Design
- Beautiful but simple: spacious, modern, calm. Hero is visually dominant; sections below are restrained.
- One accent color, one font family, max two font weights, clear hierarchy, readable line length.
- Whitespace, soft surfaces, subtle borders/shadows, rounded corners. No heavy gradients, excess blur, or meaningless icons.
- Light and dark themes with readable contrast. Default to the OS preference; a manual toggle may be remembered locally.
- Responsive for phone, tablet, desktop.
- Motion: subtle hover/reveal only, and respect `prefers-reduced-motion`.
- No modals, carousels, fake chat widgets, or loading simulations.
- Every element must serve a purpose. Remove pure decoration.

## Change discipline
- Do only the task requested. No unrequested sections, features, files, redesigns, or refactors.
- Inspect the existing project before a substantial change. Commit before a big change if this is a Git repo.
- Never delete or overwrite existing work without being asked.
- If requirements conflict or a detail is missing, stop and flag it or mark `TODO`. Do not silently guess.