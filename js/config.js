/**
 * Application-wide configuration and constants
 * Centralizes magic strings to prevent duplication and typos
 *
 * Usage: CONFIG.PAGES.INDEX, CONFIG.ROUTES.WORK, etc.
 */

const CONFIG = {
  // Page identifiers and routes
  PAGES: {
    INDEX: 'index',
    WORK: 'work',
    ABOUT: 'about',
    EXTENSIONS: 'extensions',
    RESUME: 'resume',
    NOT_FOUND: 'not-found'
  },

  ROUTES: {
    INDEX: 'index.html',
    WORK: 'work.html',
    ABOUT: 'about.html',
    EXTENSIONS: 'extensions.html'
  },

  BACKGROUND_CLASSES: {
    INDEX: 'index-bg',
    WORK: 'work-bg',
    ABOUT: 'about-bg',
    EXTENSIONS: 'extensions-bg'
  },

  // DOM selectors
  SELECTORS: {
    BOUNCE_CONTAINER: '.bounce',
    BOUNCE_WORDS: '.bounce .word',
    WORD: '.word',
    DROPDOWN: '.dropdown',
    DROPDOWN_TOGGLE: '.dropdown-toggle',
    NAV_ITEM: '.nav-item'
  },

  // DOM IDs
  IDS: {
    LAST_COMMIT: 'last-commit',
    // <main> on every page; target of the "Skip to content" link
    MAIN_CONTENT: 'main-content',
    RESUME_MENU: 'resume-menu',
    RESUME_SHEET: 'resume-sheet'
  },

  // CSS class names
  CLASSES: {
    ACTIVE: 'active',
    NAV: 'nav',
    BUTTON: 'button',
    TEXT_BUTTON: 'text-button',
    DROPDOWN: 'dropdown',
    DROPDOWN_TOGGLE: 'dropdown-toggle',
    DROPDOWN_MENU: 'dropdown-menu',
    DROPDOWN_ITEM: 'dropdown-item',
    DROPDOWN_ITEM_SUBTEXT: 'dropdown-item-subtext',
    LOGO: 'logo',
    NAV_LEFT: 'nav-left',
    NAV_RIGHT: 'nav-right',
    SKIP_LINK: 'skip-link'
  },

  // Bouncing words animation (about page)
  BOUNCE: {
    // Max speed per axis in pixels per frame
    MAX_SPEED: 1,
    // Attempts to find a non-overlapping start position per word
    PLACEMENT_ATTEMPTS: 50
  },

  // Media queries shared by scripts
  MEDIA: {
    REDUCED_MOTION: '(prefers-reduced-motion: reduce)'
  },

  // "Back" link on project pages: goes back in history when the visitor came
  // from this site, otherwise follows its href (the Design page)
  BACK_LINK: {
    SELECTOR: '.js-back-link'
  },

  // Footer "Last updated" configuration
  FOOTER: {
    // document.lastModified falls back to the current time when the server sends
    // no Last-Modified header; dates newer than this are treated as unknown
    LAST_MODIFIED_MIN_AGE_MS: 5000
  },

  // Event names
  EVENTS: {
    DOM_CONTENT_LOADED: 'DOMContentLoaded',
    CLICK: 'click',
    KEYDOWN: 'keydown',
    LOAD: 'load',
    CHANGE: 'change',
    RESIZE: 'resize'
  },

  // Keyboard keys
  KEYS: {
    ESCAPE: 'Escape'
  },

  // Text strings
  TEXT: {
    LAST_UPDATED_PREFIX: 'Last updated: ',
    LAST_UPDATED_FALLBACK: 'Check GitHub for latest changes',
    CV_OUT_OF_DATE: 'Out of date!',
    SKIP_TO_CONTENT: 'Skip to content'
  },

  // Asset paths
  ASSETS: {
    LOGO: 'assets/images/Maximilian-relam-wide.svg',
    CV_ENGLISH: 'assets/images/maximilian-relam-wide-CV-english.pdf',
    CV_SWEDISH: 'assets/images/maximilian-relam-wide-CV-swedish.pdf',
    ICONS: {
      SUN_GLASSES: 'assets/icons/sun-glasses.svg',
      GLASSES:     'assets/icons/glasses.svg',
      STICKMAN:    'assets/icons/stickman.svg',
      STICKMAN2:   'assets/icons/stickman2.svg',
      PENCIL:      'assets/icons/pencil.svg',
      BOOK:        'assets/icons/book.svg'
    }
  },

  // Component paths
  COMPONENTS: {
    FOOTER: 'components/footer.html'
  },

  // CDN URLs
  CDN: {
    FEATHER_ICONS: 'https://unpkg.com/feather-icons@4.29.2/dist/feather.min.js'
  },

  // Locale settings
  LOCALE: {
    SWEDISH: 'sv-SE',
    ENGLISH: 'en-US',
    TIMEZONE_STOCKHOLM: 'Europe/Stockholm'
  },

  // Light/dark theme configuration
  THEME: {
    STORAGE_KEY: 'theme',
    ATTRIBUTE: 'data-theme',
    LIGHT: 'light',
    DARK: 'dark',
    MEDIA_QUERY: '(prefers-color-scheme: dark)',
    SELECTORS: {
      TOGGLE: '.theme-toggle'
    },
    CLASSES: {
      TOGGLE: 'theme-toggle',
      TOGGLE_DESKTOP: 'theme-toggle--desktop',
      TOGGLE_MOBILE: 'theme-toggle--mobile',
      ICON_SUN: 'theme-toggle__icon--sun',
      ICON_MOON: 'theme-toggle__icon--moon'
    },
    ICONS: {
      SUN: 'sun',
      MOON: 'moon'
    },
    LABELS: {
      TO_DARK: 'Switch to dark mode',
      TO_LIGHT: 'Switch to light mode'
    }
  },

  // "Copy email" button (homepage contact card)
  COPY_EMAIL: {
    SELECTOR: '.js-copy-email',
    // Wrapper holding the button, the address and the status element
    CONTAINER_SELECTOR: '.contact-info',
    // Element whose text is the address to copy
    VALUE_SELECTOR: '.js-copy-email-value',
    LABEL_SELECTOR: '.copy-email__label',
    STATUS_SELECTOR: '.js-copy-email-status',
    COPIED_CLASS: 'is-copied',
    // How long the "Copied" confirmation stays visible (ms)
    RESET_DELAY: 2000,
    TEXT: {
      DEFAULT: 'Copy email',
      COPIED: 'Copied',
      FAILED: "Couldn't copy, address selected",
      ANNOUNCE_COPIED: 'Email address copied to clipboard'
    }
  },

  // Work preview hover configuration
  WORK_PREVIEW: {
    DEFAULT: 'coop',
    // Grace period (ms) before resetting to the default project. The work card
    // and the preview are separate grid children with a 1rem column gap, so the
    // pointer briefly leaves both when travelling between them.
    RESET_DELAY: 120,
    PROJECTS: {
      coop:      { cssClass: 'project--coop',      href: 'coop.html',  img: 'assets/images/Coop/coop-ver2.webp',            alt: 'Coop Insights', title: 'Coop Insights', subtitle: 'Coop Sverige' },
      volvo:     { cssClass: 'project--volvo',     href: 'volvo.html', img: 'assets/images/volvo/Cover-Volvo.webp',         alt: 'Volvo',         title: 'Volvo',         subtitle: 'Volvo Cars' },
      telia:     { cssClass: 'project--telia',     href: 'telia.html', img: 'assets/images/Telia/cover-telia.webp',         alt: 'Telia',         title: 'Telia',         subtitle: 'Mitt Telia' },
      biljetter: { cssClass: 'project--biljetter', href: null,         img: 'assets/images/Biljetter/biljetter-cover.webp', alt: 'Biljetter',     title: 'Biljetter',     subtitle: 'Coming soon' }
    },
    SELECTORS: {
      LIST_ITEM:    '.work-list-item[data-project]',
      WORK_BLOCK:   '.content-block.work',
      PREVIEW:      '.js-work-preview',
      PREVIEW_LINK: '.featured-project-link',
      PREVIEW_IMGS: 'img[data-project]',
      TITLE:        '.titles .card-title:first-child',
      SUBTITLE:     '.titles .card-title.second'
    },
    CLASSES: { ACTIVE_IMG: 'is-active' }
  },

  // Carousel configuration
  CAROUSEL: {
    SELECTORS: {
      CONTAINER: '.client-logo-list',
      TRACK: '.client-logo-track'
    },
    CLASSES: {
      DRAGGING: 'is-dragging',
      PAUSED: 'is-paused'
    },
    // Logo count (original set, duplicated for seamless loop)
    LOGO_COUNT: 8,
    // Dimensions per breakpoint (matches CSS)
    DIMENSIONS: {
      DESKTOP: { logoWidth: 185, padding: 64 },   // 4rem = 64px
      TABLET: { logoWidth: 185, padding: 32 },    // 2rem = 32px
      MOBILE: { logoWidth: 140, padding: 24 }     // 1.5rem = 24px
    },
    BREAKPOINTS: {
      TABLET: 768,
      MOBILE: 463
    },
    // Physics settings
    MOMENTUM: {
      FRICTION: 0.92,
      MIN_VELOCITY: 0.5,
      VELOCITY_SCALE: 0.3
    },
    // Timing
    RESUME_DELAY: 2000,           // ms before resuming CSS animation
    MIN_DRAG_DISTANCE: 5          // px threshold to start drag
  }
};
