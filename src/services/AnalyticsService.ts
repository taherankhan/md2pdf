import ReactGA from 'react-ga4';

const ANALYTICS_ID =
  (import.meta.env.GA_MEASUREMENT_ID as string | undefined) ||
  (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined);
const IS_DEV = import.meta.env.DEV;

const AI_REFERRER_PATTERNS: ReadonlyArray<{ engine: string; match: RegExp }> = [
  { engine: 'ChatGPT', match: /(^|\.)(chatgpt\.com|chat\.openai\.com)$/i },
  { engine: 'Perplexity', match: /(^|\.)perplexity\.ai$/i },
  { engine: 'Claude', match: /(^|\.)claude\.ai$/i },
  { engine: 'Gemini', match: /(^|\.)gemini\.google\.com$/i },
  { engine: 'Copilot', match: /(^|\.)copilot\.microsoft\.com$/i },
  { engine: 'You.com', match: /(^|\.)you\.com$/i },
  { engine: 'Phind', match: /(^|\.)phind\.com$/i },
  { engine: 'Grok', match: /(^|\.)(grok\.com|x\.ai)$/i },
  { engine: 'DeepSeek', match: /(^|\.)deepseek\.com$/i },
];

const AI_REF_SESSION_KEY = 'md2pdfx_ai_ref_tracked';

function detectAiEngine(referrer: string, search: string): string | null {
  try {
    const utmSource = new URLSearchParams(search).get('utm_source');
    if (utmSource) {
      const hit = AI_REFERRER_PATTERNS.find((p) => p.match.test(utmSource));
      if (hit) return hit.engine;
    }
    if (referrer) {
      const host = new URL(referrer).hostname;
      const hit = AI_REFERRER_PATTERNS.find((p) => p.match.test(host));
      if (hit) return hit.engine;
    }
  } catch {
    // Ignore malformed referrer/URL
  }
  return null;
}

const log = (...args: unknown[]) => {
  if (IS_DEV) console.log('[Analytics]', ...args);
};

let reactGaInitialized = false;

function sendViaWindowGtag(eventName: string, params: Record<string, unknown>) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, params);
  }
}

export const AnalyticsService = {
  isEnabled: () => Boolean(ANALYTICS_ID),

  initialize: () => {
    if (!ANALYTICS_ID) {
      if (IS_DEV) {
        console.warn(
          'Google Analytics disabled: set GA_MEASUREMENT_ID in .env (format G-XXXXXXXXXX)'
        );
      }
      return;
    }

    // Avoid loading gtag/js a second time if index.html already injected it
    const existingGtag =
      typeof document !== 'undefined' &&
      Boolean(document.querySelector('script[src*="googletagmanager.com/gtag/js"]'));
    if (existingGtag) {
      log('gtag.js already loaded by index.html — skipping duplicate ReactGA.initialize');
      return;
    }

    ReactGA.initialize(ANALYTICS_ID);
    reactGaInitialized = true;
    log('initialized', ANALYTICS_ID);
  },

  trackPageView: (path: string, title?: string) => {
    log('pageview', path, title);
    if (reactGaInitialized && ANALYTICS_ID) {
      ReactGA.send({
        hitType: 'pageview',
        page: path,
        title: title ?? document.title,
      });
      return;
    }
    sendViaWindowGtag('page_view', { page_path: path, page_title: title ?? document.title });
  },

  trackEvent: (category: string, action: string, label?: string) => {
    log('event', category, action, label);
    if (reactGaInitialized && ANALYTICS_ID) {
      ReactGA.event({
        category,
        action,
        label,
      });
      return;
    }
    sendViaWindowGtag(action, { event_category: category, event_label: label });
  },

  /** Detects and logs first-touch referrals from AI answer engines (once per session). */
  trackAiReferralIfPresent: (landingPath: string, search: string) => {
    try {
      if (sessionStorage.getItem(AI_REF_SESSION_KEY)) return;
      const engine = detectAiEngine(document.referrer, search);
      if (!engine) return;
      sessionStorage.setItem(AI_REF_SESSION_KEY, engine);
      AnalyticsService.events.aiReferral(engine, landingPath);
    } catch {
      // sessionStorage may be unavailable in restricted contexts
    }
  },

  events: {
    exportPDF: (theme: string, chars: number) => {
      AnalyticsService.trackEvent('Export', 'Download PDF', `Theme: ${theme}, Length: ${chars}`);
    },
    exportDocument: (format: string, theme: string, chars: number) => {
      AnalyticsService.trackEvent(
        'Export',
        `Download ${format.toUpperCase()}`,
        `Theme: ${theme}, Length: ${chars}`
      );
    },
    changeTheme: (theme: string) => {
      AnalyticsService.trackEvent('Appearance', 'Change Theme', theme);
    },
    toggleFullScreen: (pane: string, state: boolean) => {
      AnalyticsService.trackEvent(
        'UI',
        'Toggle Fullscreen',
        `${pane} ${state ? 'maximized' : 'restored'}`
      );
    },
    uploadFile: (fileType: string) => {
      AnalyticsService.trackEvent('Content', 'Upload File', fileType);
    },
    editorViewMode: (mode: string) => {
      AnalyticsService.trackEvent('Editor', 'View Mode', mode);
    },
    editorFormat: (action: string) => {
      AnalyticsService.trackEvent('Editor', 'Format', action);
    },
    editorDraftRestore: () => {
      AnalyticsService.trackEvent('Editor', 'Draft', 'restore');
    },
    editorFileUpload: (fileType: string) => {
      AnalyticsService.trackEvent('Editor', 'Upload', fileType);
    },

    /** Landing page */
    landingCta: (location: string) => {
      AnalyticsService.trackEvent('Landing', 'CTA Click', location);
    },
    landingNav: (sectionId: string) => {
      AnalyticsService.trackEvent('Landing', 'Nav Scroll', sectionId);
    },
    landingThemePreview: (themeName: string) => {
      AnalyticsService.trackEvent('Landing', 'Theme Preview', themeName);
    },
    landingContactSubmit: () => {
      AnalyticsService.trackEvent('Landing', 'Contact Form', 'submit_success');
    },
    aiReferral: (engine: string, landingPath: string) => {
      AnalyticsService.trackEvent('AI Referral', engine, landingPath);
      sendViaWindowGtag('ai_referral', { ai_engine: engine, landing_path: landingPath });
    },
  },
};
