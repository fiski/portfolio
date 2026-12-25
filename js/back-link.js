/**
 * "Back" link on project pages
 *
 * The link's href points to the Design page, so it works without JavaScript and
 * for visitors who arrive from a search result or a shared link. When the
 * previous page was on this site, it goes back in history instead, which keeps
 * the visitor's scroll position on the page they came from.
 */

/**
 * Checks whether the previous page in history is a page on this site
 *
 * @returns {boolean} True if going back stays on this site
 */
function cameFromThisSite() {
    if (!document.referrer || window.history.length < 2) return false;

    try {
        return new URL(document.referrer).origin === window.location.origin;
    } catch (error) {
        return false;
    }
}

/**
 * Makes each back link go back in history when the visitor came from this site
 */
function initBackLinks() {
    document.querySelectorAll(CONFIG.BACK_LINK.SELECTOR).forEach((link) => {
        link.addEventListener(CONFIG.EVENTS.CLICK, (event) => {
            if (!cameFromThisSite()) return;

            event.preventDefault();
            window.history.back();
        });
    });
}

document.addEventListener(CONFIG.EVENTS.DOM_CONTENT_LOADED, initBackLinks);
