/* Two-language switch. Indonesian stays in the HTML; English lives here. */
(function () {
  "use strict";

  var STORAGE_KEY = "s1lf1-lang";
  var DEFAULT_LANG = "id";

  var english = {
    "meta.title": "S1LF1: A personal AI assistant for Windows",
    "meta.description": "S1LF1 is a personal AI assistant for Windows 10/11 64-bit. It takes spoken or typed commands, runs the task, and reports the result.",

    "a11y.skip": "Skip to content",
    "a11y.brand": "S1LF1, back to top",
    "a11y.nav": "Main navigation",
    "a11y.lang": "Language",
    "a11y.github": "S1LF1 source code on GitHub",
    "a11y.features": "S1LF1 core capabilities",
    "a11y.limits": "Usage notes",
    "a11y.backToTop": "Back to top",

    "nav.features": "Features",
    "nav.demo": "Demo",
    "nav.how": "How it works",
    "nav.tech": "Tech",
    "nav.download": "Download",

    "identity.line": "Interactive, Logical, Flexible, and Intelligent System",

    "hero.download": "Download",
    "hero.note": "Windows 10/11 64-bit only.",
    "hero.shotAlt": "S1LF1 start screen on Windows with the companion character and a command box.",

    "features.title.lead": "What",
    "features.title.tail": "can do",
    "features.voice.title": "Voice activation",
    "features.voice.text": "Say the wake word, then speak in Indonesian or English. Replies come back as text and voice.",
    "features.search.title": "Web search",
    "features.search.text": "Search for information through the Tavily or Serper API, then read the pages it finds before answering.",
    "features.byok.title": "Bring your own model (BYOK)",
    "features.byok.text": "Connect a model through an OpenAI-compatible endpoint (API address): OpenAI, Gemini, Groq, OpenRouter, or a local model.",
    "features.security.title": "Security and permissions",
    "features.security.text": "Risky actions pass through a permission layer first. You can choose ask, allow, or deny. API keys are stored in Windows Credential Manager.",
    "features.apps.title": "App control",
    "features.apps.text": "The backend scans installed apps, matches the name, then opens or closes the app on command.",
    "features.reminders.title": "Reminders",
    "features.reminders.text": "Create relative, absolute, or recurring reminders. They are stored locally and survive an app restart.",
    "features.history.title": "Local history",
    "features.history.text": "Search, pin, rename, or delete your chat history, stored locally on your computer.",
    "features.automation.title": "Desktop automation",
    "features.automation.text": "Run browser and desktop automation, and manage files, volume, screenshots, or PowerShell commands with tools.",

    "demo.title.lead": "See",
    "demo.title.tail": "at work",
    "demo.intro": "The demo is a real recording of the app: a typed command, then the model's reply in the chat window.",
    "demo.mediaAlt": "S1LF1 screen recording on Windows: the chat window with the companion character, a typed greeting, and a reply from the AI model.",
    "demo.caption": "Real recording: typing a greeting, then asking for the capability list and reading the reply in the chat window.",

    "work.title": "How it works",
    "work.intro.lead": "You just speak or type. The AI model picks the step it needs to take, then",
    "work.intro.tail": "does it and replies with the actual result.",
    "work.step1.title": "Speak or type",
    "work.step1.text": "Say the wake word, then speak in Indonesian or English. You can also type the command directly.",
    "work.step2.title": "The model picks a step",
    "work.step2.text": "The AI model you connected reads the command, then decides whether a reply is enough or it needs to use a tool.",
    "work.step3.title": "runs the task",
    "work.step3.text": "opens an app, searches for information, or sets a reminder. Risky actions can ask for approval first, depending on your setting: ask, allow, or deny.",
    "work.step4.title": "The result comes back to you",
    "work.step4.text": "replies in text and voice with the actual result. The Stop button cancels a request that is still running.",

    "tech.title": "Technology and requirements",
    "tech.intro": "runs on Windows with Python, PyWebView, Vite, and TypeScript. You choose and connect the AI model yourself.",
    "tech.frontend.term": "Frontend",
    "tech.frontend.desc": "Vite and TypeScript. The part you see and click.",
    "tech.backend.term": "Backend",
    "tech.backend.desc": "Python. Runs commands, calls tools, and talks to the AI model.",
    "tech.shell.term": "Desktop shell",
    "tech.shell.desc": "PyWebView. Shows the frontend in a Windows app window.",
    "tech.model.term": "AI model",
    "tech.model.desc": "An OpenAI-compatible endpoint (API address). Choose OpenAI, Gemini, Groq, OpenRouter, or a local model.",
    "tech.storage.term": "Storage",
    "tech.storage.desc": "Chat history and settings are stored on your computer, in the app folder.",
    "tech.system.term": "System",
    "tech.system.desc": "Windows 10/11, 64-bit.",
    "tech.limits1": "Speech recognition (STT) and the default voice (TTS) need internet. Typed commands for local tasks still work offline.",
    "tech.limits2": "The AI model needs internet unless you use a local model. Your messages go to the model provider you choose.",
    "tech.limits3": "The default voice sends reply text to Microsoft's online speech service.",

    "download.title.lead": "Download",
    "download.intro": "Available for Windows 10/11 64-bit. Choose the installer or the portable version.",
    "download.installer": "Download Installer (Setup)",
    "download.installerNote": "Installs like a normal Windows app.",
    "download.portable": "Download Portable (ZIP)",
    "download.portableNote": "Extract, then run. No installation.",
    "download.todoNote": "Download links are not filled in yet.",
    "download.req.system.term": "System",
    "download.req.system.text": "Windows 10/11, 64-bit.",
    "download.req.model.term": "AI model",
    "download.req.model.text": "You need your own model API key. Enter it in Settings on first run.",
    "download.req.webview.term": "WebView2",
    "download.req.webview.text": "Needs the Microsoft Edge WebView2 runtime. Already available on Windows 11 and current Windows 10.",
    "download.req.smartscreen.term": "SmartScreen",
    "download.req.smartscreen.lead": "The app is not signed. If a warning appears, choose",
    "download.req.smartscreen.mid": ", then",

    "footer.source": "Source code",
    "footer.createdBy": "Created by:",

    "a11y.langChanged": "Language changed to English."
  };

  var announcements = {
    id: "Bahasa diubah ke Indonesia.",
    en: english["a11y.langChanged"]
  };

  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(
    document.querySelectorAll("[data-lang-option]")
  );
  var status = document.querySelector("[data-lang-status]");

  function bind(selector, attribute, read, write) {
    return Array.prototype.map.call(
      document.querySelectorAll(selector),
      function (element) {
        return {
          element: element,
          key: element.getAttribute(attribute),
          original: read(element),
          write: write
        };
      }
    );
  }

  var bindings = []
    .concat(
      bind(
        "[data-i18n]",
        "data-i18n",
        function (element) {
          return element.textContent;
        },
        function (element, value) {
          element.textContent = value;
        }
      )
    )
    .concat(
      bind(
        "[data-i18n-aria-label]",
        "data-i18n-aria-label",
        function (element) {
          return element.getAttribute("aria-label");
        },
        function (element, value) {
          element.setAttribute("aria-label", value);
        }
      )
    )
    .concat(
      bind(
        "[data-i18n-alt]",
        "data-i18n-alt",
        function (element) {
          return element.getAttribute("alt");
        },
        function (element, value) {
          element.setAttribute("alt", value);
        }
      )
    )
    .concat(
      bind(
        "[data-i18n-content]",
        "data-i18n-content",
        function (element) {
          return element.getAttribute("content");
        },
        function (element, value) {
          element.setAttribute("content", value);
        }
      )
    );

  function translate(lang) {
    var isEnglish = lang === "en";
    root.lang = lang;

    bindings.forEach(function (binding) {
      var hasEnglish = Object.prototype.hasOwnProperty.call(
        english,
        binding.key
      );
      var value = isEnglish && hasEnglish ? english[binding.key] : binding.original;
      binding.write(binding.element, value);
    });

    buttons.forEach(function (button) {
      var isActive = button.getAttribute("data-lang-option") === lang;
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function readLanguage() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      return stored === "en" || stored === "id" ? stored : DEFAULT_LANG;
    } catch (error) {
      return DEFAULT_LANG;
    }
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Private mode or a blocked file URL: the switch still works this visit. */
    }
  }

  function setLanguage(lang, announce) {
    translate(lang);

    if (announce && status) {
      status.textContent = announcements[lang];
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var lang = button.getAttribute("data-lang-option");
      saveLanguage(lang);
      setLanguage(lang, true);
    });
  });

  setLanguage(readLanguage(), false);
})();
