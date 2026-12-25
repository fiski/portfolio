/**
 * "Copy email" button on the homepage contact card.
 *
 * Copies the address to the clipboard instead of opening a mail client
 * (mailto links are often unwanted). Shows a short "Copied" confirmation and
 * announces it to screen readers. If the Clipboard API is unavailable
 * (non-HTTPS, blocked permission), the address is selected so the visitor
 * can copy it manually.
 */
(function () {
    const cfg = CONFIG.COPY_EMAIL;

    /**
     * Selects the text of an element so it can be copied manually
     * @param {HTMLElement} element - Element whose text to select
     */
    function selectText(element) {
        const range = document.createRange();
        range.selectNodeContents(element);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
    }

    /**
     * Wires one copy button
     * @param {HTMLButtonElement} button - The copy button
     */
    function initButton(button) {
        const container = button.closest(cfg.CONTAINER_SELECTOR) || document;
        const valueEl = container.querySelector(cfg.VALUE_SELECTOR);
        const labelEl = button.querySelector(cfg.LABEL_SELECTOR);
        const statusEl = container.querySelector(cfg.STATUS_SELECTOR);
        if (!valueEl || !labelEl) return;

        let resetTimer = null;

        /**
         * Shows a temporary message on the button, then restores the default label
         * @param {string} label - Text to show on the button
         * @param {string} announcement - Text for screen readers
         * @param {boolean} copied - Whether to show the check icon
         */
        function showFeedback(label, announcement, copied) {
            labelEl.textContent = label;
            button.classList.toggle(cfg.COPIED_CLASS, copied);
            if (statusEl) statusEl.textContent = announcement;

            clearTimeout(resetTimer);
            resetTimer = setTimeout(function () {
                labelEl.textContent = cfg.TEXT.DEFAULT;
                button.classList.remove(cfg.COPIED_CLASS);
                if (statusEl) statusEl.textContent = '';
            }, cfg.RESET_DELAY);
        }

        /**
         * Falls back to selecting the address when copying isn't possible
         */
        function onFailure() {
            selectText(valueEl);
            showFeedback(cfg.TEXT.FAILED, cfg.TEXT.FAILED, false);
        }

        button.addEventListener(CONFIG.EVENTS.CLICK, function () {
            const email = valueEl.textContent.trim();
            if (!navigator.clipboard || !window.isSecureContext) {
                onFailure();
                return;
            }
            navigator.clipboard.writeText(email).then(function () {
                showFeedback(cfg.TEXT.COPIED, cfg.TEXT.ANNOUNCE_COPIED, true);
            }, onFailure);
        });
    }

    document.addEventListener(CONFIG.EVENTS.DOM_CONTENT_LOADED, function () {
        document.querySelectorAll(cfg.SELECTOR).forEach(initButton);
    });
})();
