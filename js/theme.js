/**
 * Light/dark theme handling
 *
 * Loaded in <head> (right after config.js) so the theme is applied to <html>
 * before first paint, avoiding a flash of the wrong theme.
 *
 * Resolution order: explicit choice saved in localStorage, otherwise the
 * operating system preference (which is followed live until the visitor
 * picks a theme with the toggle).
 */
const Theme = (function () {
    const root = document.documentElement;
    const systemQuery = window.matchMedia ? window.matchMedia(CONFIG.THEME.MEDIA_QUERY) : null;

    /**
     * Reads the saved theme choice
     * @returns {string|null} 'light', 'dark', or null when nothing valid is stored
     */
    function getStoredTheme() {
        try {
            const value = localStorage.getItem(CONFIG.THEME.STORAGE_KEY);
            return value === CONFIG.THEME.LIGHT || value === CONFIG.THEME.DARK ? value : null;
        } catch (e) {
            return null;
        }
    }

    /**
     * Persists the theme choice; fails silently when storage is unavailable
     * @param {string} theme - 'light' or 'dark'
     */
    function storeTheme(theme) {
        try {
            localStorage.setItem(CONFIG.THEME.STORAGE_KEY, theme);
        } catch (e) {
            /* Private mode or blocked storage: theme still applies for this page */
        }
    }

    /**
     * Returns the theme from the operating system preference
     * @returns {string} 'light' or 'dark'
     */
    function getSystemTheme() {
        return systemQuery && systemQuery.matches ? CONFIG.THEME.DARK : CONFIG.THEME.LIGHT;
    }

    /**
     * Returns the currently applied theme
     * @returns {string} 'light' or 'dark'
     */
    function getCurrentTheme() {
        return root.getAttribute(CONFIG.THEME.ATTRIBUTE) === CONFIG.THEME.DARK
            ? CONFIG.THEME.DARK
            : CONFIG.THEME.LIGHT;
    }

    /**
     * Updates aria attributes on every toggle button to match the theme
     * @param {string} theme - The applied theme
     */
    function syncToggles(theme) {
        const isDark = theme === CONFIG.THEME.DARK;
        document.querySelectorAll(CONFIG.THEME.SELECTORS.TOGGLE).forEach(function (button) {
            button.setAttribute('aria-pressed', String(isDark));
            button.setAttribute('aria-label', isDark ? CONFIG.THEME.LABELS.TO_LIGHT : CONFIG.THEME.LABELS.TO_DARK);
            button.setAttribute('title', isDark ? CONFIG.THEME.LABELS.TO_LIGHT : CONFIG.THEME.LABELS.TO_DARK);
        });
    }

    /**
     * Applies a theme to the document
     * @param {string} theme - 'light' or 'dark'
     */
    function applyTheme(theme) {
        root.setAttribute(CONFIG.THEME.ATTRIBUTE, theme);
        syncToggles(theme);
    }

    /**
     * Switches between light and dark and remembers the choice
     */
    function toggle() {
        const next = getCurrentTheme() === CONFIG.THEME.DARK ? CONFIG.THEME.LIGHT : CONFIG.THEME.DARK;
        storeTheme(next);
        applyTheme(next);
    }

    /**
     * Builds the markup for a toggle button (both icons; CSS shows the right one)
     * @param {string} modifierClass - Extra class for placement (desktop/mobile)
     * @returns {string} Button HTML
     */
    function createToggleMarkup(modifierClass) {
        const c = CONFIG.THEME.CLASSES;
        return `<button type="button" class="${c.TOGGLE} ${modifierClass}">
                    <span class="${c.ICON_MOON}" aria-hidden="true"><i data-feather="${CONFIG.THEME.ICONS.MOON}"></i></span>
                    <span class="${c.ICON_SUN}" aria-hidden="true"><i data-feather="${CONFIG.THEME.ICONS.SUN}"></i></span>
                </button>`;
    }

    /**
     * Wires click handlers on all toggle buttons currently in the DOM
     */
    function initToggles() {
        document.querySelectorAll(CONFIG.THEME.SELECTORS.TOGGLE).forEach(function (button) {
            button.addEventListener(CONFIG.EVENTS.CLICK, toggle);
        });
        syncToggles(getCurrentTheme());
    }

    // Apply immediately, before the body renders
    applyTheme(getStoredTheme() || getSystemTheme());

    // Follow OS changes until the visitor makes an explicit choice
    if (systemQuery) {
        const onSystemChange = function () {
            if (!getStoredTheme()) applyTheme(getSystemTheme());
        };
        if (systemQuery.addEventListener) {
            systemQuery.addEventListener(CONFIG.EVENTS.CHANGE, onSystemChange);
        } else if (systemQuery.addListener) {
            systemQuery.addListener(onSystemChange);
        }
    }

    return {
        createToggleMarkup: createToggleMarkup,
        initToggles: initToggles,
        toggle: toggle
    };
})();
