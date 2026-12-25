/**
 * Creates the navigation HTML element with logo, menu items, and dropdown
 *
 * @param {string} currentPage - Current page identifier ('index', 'design', 'about', 'development', 'resume')
 * @returns {HTMLElement} The constructed nav element
 */
function createNavigation(currentPage) {
    const nav = document.createElement('nav');
    nav.className = CONFIG.CLASSES.NAV;
    nav.innerHTML = `
        <div class="${CONFIG.CLASSES.NAV_LEFT}">
            <a href="${CONFIG.ROUTES.INDEX}" class="${CONFIG.CLASSES.BUTTON} ${CONFIG.CLASSES.TEXT_BUTTON} ${currentPage === CONFIG.PAGES.INDEX ? CONFIG.CLASSES.ACTIVE : ''}">
                <img src="${CONFIG.ASSETS.LOGO}" alt="Maximilian Relam Wide" class="${CONFIG.CLASSES.LOGO}">
            </a>
            <!-- Old text version
            <a href="${CONFIG.ROUTES.INDEX}" class="${CONFIG.CLASSES.BUTTON} ${CONFIG.CLASSES.TEXT_BUTTON} ${currentPage === CONFIG.PAGES.INDEX ? CONFIG.CLASSES.ACTIVE : ''}">Maximilian Relam Wide</a>
            -->
        </div>
        <div class="${CONFIG.CLASSES.NAV_RIGHT}">
            <a href="${CONFIG.ROUTES.WORK}" class="${CONFIG.CLASSES.BUTTON} ${CONFIG.CLASSES.TEXT_BUTTON} ${currentPage === CONFIG.PAGES.WORK ? CONFIG.CLASSES.ACTIVE : ''}">Design</a>
            <a href="${CONFIG.ROUTES.EXTENSIONS}" class="${CONFIG.CLASSES.BUTTON} ${CONFIG.CLASSES.TEXT_BUTTON} ${currentPage === CONFIG.PAGES.EXTENSIONS ? CONFIG.CLASSES.ACTIVE : ''}">Development</a>
            <a href="${CONFIG.ROUTES.ABOUT}" class="${CONFIG.CLASSES.BUTTON} ${CONFIG.CLASSES.TEXT_BUTTON} ${currentPage === CONFIG.PAGES.ABOUT ? CONFIG.CLASSES.ACTIVE : ''}">About</a>
            <div class="${CONFIG.CLASSES.DROPDOWN}">
                <button class="${CONFIG.CLASSES.BUTTON} ${CONFIG.CLASSES.TEXT_BUTTON} ${CONFIG.CLASSES.DROPDOWN_TOGGLE} ${currentPage === CONFIG.PAGES.RESUME ? CONFIG.CLASSES.ACTIVE : ''}" type="button" aria-expanded="false" aria-controls="${CONFIG.IDS.RESUME_MENU}">
                    Resume
                    <i class="feather-16" data-feather="chevron-down"></i>

                </button>
                <div class="${CONFIG.CLASSES.DROPDOWN_MENU}" id="${CONFIG.IDS.RESUME_MENU}">
                    <a href="${CONFIG.ASSETS.CV_ENGLISH}" class="${CONFIG.CLASSES.DROPDOWN_ITEM}" target="_blank">English<span class="${CONFIG.CLASSES.DROPDOWN_ITEM_SUBTEXT}">${CONFIG.TEXT.CV_OUT_OF_DATE}</span></a>
                    <a href="${CONFIG.ASSETS.CV_SWEDISH}" class="${CONFIG.CLASSES.DROPDOWN_ITEM}" target="_blank">Swedish<span class="${CONFIG.CLASSES.DROPDOWN_ITEM_SUBTEXT}">${CONFIG.TEXT.CV_OUT_OF_DATE}</span></a>
                </div>
            </div>
            ${Theme.createToggleMarkup(CONFIG.THEME.CLASSES.TOGGLE_DESKTOP)}
        </div>
        ${Theme.createToggleMarkup(CONFIG.THEME.CLASSES.TOGGLE_MOBILE)}
    `;
    return nav;
}

/**
 * Creates the bottom tab bar HTML element for mobile screens
 *
 * @param {string} currentPage - Current page identifier for setting active states
 * @returns {HTMLElement} The constructed bottom nav element
 */
function createBottomNav(currentPage) {
    const nav = document.createElement('nav');
    nav.className = 'bottom-nav';

    const tabs = [
        { label: 'Home',   customIcon: CONFIG.ASSETS.ICONS.SUN_GLASSES, xlargeIcon: true, href: CONFIG.ROUTES.INDEX,      page: CONFIG.PAGES.INDEX },
        { label: 'Design', customIcon: CONFIG.ASSETS.ICONS.PENCIL,                         href: CONFIG.ROUTES.WORK,       page: CONFIG.PAGES.WORK },
        { label: 'Dev',    customIcon: CONFIG.ASSETS.ICONS.GLASSES,      largeIcon: true,  href: CONFIG.ROUTES.EXTENSIONS, page: CONFIG.PAGES.EXTENSIONS },
        { label: 'About',  customIcon: CONFIG.ASSETS.ICONS.STICKMAN2,    href: CONFIG.ROUTES.ABOUT,      page: CONFIG.PAGES.ABOUT },
    ];

    tabs.forEach(tab => {
        const isActive = currentPage === tab.page;
        const a = document.createElement('a');
        a.className = 'bottom-nav-item' + (isActive ? ' active' : '');
        a.href = tab.href;
        const iconClass = tab.xlargeIcon ? ' bottom-nav-custom-icon--xl'
            : tab.largeIcon ? ' bottom-nav-custom-icon--lg'
            : '';
        const iconHTML = tab.customIcon
            ? `<span class="bottom-nav-icon-wrap"><img class="bottom-nav-custom-icon${iconClass}" src="${tab.customIcon}" alt=""></span>`
            : `<span class="bottom-nav-icon-wrap"><i data-feather="${tab.icon}"></i></span>`;
        a.innerHTML = `${iconHTML}<span>${tab.label}</span>`;
        nav.appendChild(a);
    });

    // Resume tab with action sheet
    const isResumeActive = currentPage === CONFIG.PAGES.RESUME;
    const wrapper = document.createElement('div');
    wrapper.className = 'bottom-nav-resume-wrapper';

    const sheet = document.createElement('div');
    sheet.className = 'bottom-nav-resume-sheet';
    sheet.id = CONFIG.IDS.RESUME_SHEET;
    sheet.innerHTML = `<a href="${CONFIG.ASSETS.CV_ENGLISH}" target="_blank">English CV<span class="${CONFIG.CLASSES.DROPDOWN_ITEM_SUBTEXT}">${CONFIG.TEXT.CV_OUT_OF_DATE}</span></a><a href="${CONFIG.ASSETS.CV_SWEDISH}" target="_blank">Swedish CV<span class="${CONFIG.CLASSES.DROPDOWN_ITEM_SUBTEXT}">${CONFIG.TEXT.CV_OUT_OF_DATE}</span></a>`;

    const btn = document.createElement('button');
    btn.className = 'bottom-nav-item' + (isResumeActive ? ' active' : '');
    btn.type = 'button';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', CONFIG.IDS.RESUME_SHEET);
    btn.innerHTML = `<span class="bottom-nav-icon-wrap"><img class="bottom-nav-custom-icon" src="${CONFIG.ASSETS.ICONS.BOOK}" alt=""></span><span>Resume</span>`;
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        setResumeSheetOpen(wrapper, !wrapper.classList.contains('open'));
    });

    wrapper.appendChild(sheet);
    wrapper.appendChild(btn);
    nav.appendChild(wrapper);

    return nav;
}

/**
 * Initializes and appends the bottom tab bar to the page
 *
 * @param {string} currentPage - Current page identifier for setting active states
 */
function initBottomNav(currentPage) {
    const bottomNav = createBottomNav(currentPage);
    document.body.appendChild(bottomNav);

    // Close Resume sheet on outside click
    document.addEventListener(CONFIG.EVENTS.CLICK, function() {
        var wrapper = document.querySelector('.bottom-nav-resume-wrapper');
        if (wrapper) setResumeSheetOpen(wrapper, false);
    });

    // Close Resume sheet on Escape
    document.addEventListener(CONFIG.EVENTS.KEYDOWN, function(e) {
        if (e.key === CONFIG.KEYS.ESCAPE) {
            var wrapper = document.querySelector('.bottom-nav-resume-wrapper');
            if (wrapper) setResumeSheetOpen(wrapper, false);
        }
    });
}

/**
 * Opens or closes the mobile Resume sheet and tells assistive technology
 *
 * @param {HTMLElement} wrapper - The .bottom-nav-resume-wrapper element
 * @param {boolean} open - Whether the sheet should be open
 */
function setResumeSheetOpen(wrapper, open) {
    wrapper.classList.toggle('open', open);
    var button = wrapper.querySelector('button');
    if (button) button.setAttribute('aria-expanded', String(open));
}

/**
 * Inserts a "Skip to content" link as the first focusable element, so keyboard
 * users can jump past the navigation. Only added when the page has a main
 * content landmark to skip to.
 */
function initSkipLink() {
    var main = document.getElementById(CONFIG.IDS.MAIN_CONTENT);
    if (!main) return;

    // Lets the link move focus into <main>, not just scroll to it
    if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');

    var link = document.createElement('a');
    link.className = CONFIG.CLASSES.SKIP_LINK;
    link.href = '#' + CONFIG.IDS.MAIN_CONTENT;
    link.textContent = CONFIG.TEXT.SKIP_TO_CONTENT;
    document.body.insertBefore(link, document.body.firstChild);
}

/**
 * Initializes and inserts navigation into the page, manages background classes and active states
 *
 * @param {string} currentPage - Current page identifier for setting active states and backgrounds
 */
function initNavigation(currentPage) {
    const body = document.body;

    // Create and insert navigation
    const nav = createNavigation(currentPage);
    body.insertBefore(nav, body.firstChild);
    initSkipLink();

    // Mark body as loaded to prevent FOUC
    body.classList.add('js-loaded');

    // Remove all existing background classes
    body.classList.remove(
        CONFIG.BACKGROUND_CLASSES.INDEX,
        CONFIG.BACKGROUND_CLASSES.WORK,
        CONFIG.BACKGROUND_CLASSES.ABOUT,
        CONFIG.BACKGROUND_CLASSES.EXTENSIONS
    );

    // Add the appropriate background class based on the current page
    switch (currentPage) {
        case CONFIG.PAGES.INDEX:
            body.classList.add(CONFIG.BACKGROUND_CLASSES.INDEX);
            break;
        case CONFIG.PAGES.WORK:
            body.classList.add(CONFIG.BACKGROUND_CLASSES.WORK);
            break;
        case CONFIG.PAGES.ABOUT:
            body.classList.add(CONFIG.BACKGROUND_CLASSES.ABOUT);
            break;
        case CONFIG.PAGES.EXTENSIONS:
            body.classList.add(CONFIG.BACKGROUND_CLASSES.EXTENSIONS);
            break;
    }

    // Update navigation items
    const navItems = document.querySelectorAll(CONFIG.SELECTORS.NAV_ITEM);
    navItems.forEach(item => {
        const link = item.querySelector('a');
        if (link) {
            const href = link.getAttribute('href');
            if (href === CONFIG.ROUTES.INDEX && currentPage === CONFIG.PAGES.INDEX) {
                item.classList.add(CONFIG.CLASSES.ACTIVE);
            } else if (href === CONFIG.ROUTES.WORK && currentPage === CONFIG.PAGES.WORK) {
                item.classList.add(CONFIG.CLASSES.ACTIVE);
            } else if (href === CONFIG.ROUTES.EXTENSIONS && currentPage === CONFIG.PAGES.EXTENSIONS) {
                item.classList.add(CONFIG.CLASSES.ACTIVE);
            } else if (href === CONFIG.ROUTES.ABOUT && currentPage === CONFIG.PAGES.ABOUT) {
                item.classList.add(CONFIG.CLASSES.ACTIVE);
            } else {
                item.classList.remove(CONFIG.CLASSES.ACTIVE);
            }
        }
    });
    
    // Initialize dropdown functionality
    initDropdown();

    // Wire light/dark theme toggles
    Theme.initToggles();
    
    // Inject bottom tab bar (mobile only, experimental)
    initBottomNav(currentPage);

    // Ensure Feather is loaded, then replace icons (includes bottom nav icons)
    loadFeatherIfNeeded(function() {
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    });
}

/**
 * Dynamically loads Feather Icons library from CDN if not already available
 *
 * @param {Function} callback - Function to execute after Feather Icons is loaded
 */
function loadFeatherIfNeeded(callback) {
    if (typeof feather !== 'undefined') {
        callback && callback();
        return;
    }
    var existing = document.querySelector('script[data-feather-cdn]');
    if (existing) {
        existing.addEventListener(CONFIG.EVENTS.LOAD, function() { callback && callback(); });
        return;
    }
    var script = document.createElement('script');
    script.src = CONFIG.CDN.FEATHER_ICONS;
    script.async = true;
    script.setAttribute('data-feather-cdn', 'true');
    script.onload = function() { callback && callback(); };
    document.head.appendChild(script);
}

/**
 * Initializes dropdown menu functionality with click handlers, keyboard navigation, and click-outside behavior
 */
function initDropdown() {
    const dropdowns = document.querySelectorAll(CONFIG.SELECTORS.DROPDOWN);

    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector(CONFIG.SELECTORS.DROPDOWN_TOGGLE);

        if (toggle) {
            toggle.addEventListener(CONFIG.EVENTS.CLICK, function(e) {
                e.preventDefault();
                e.stopPropagation();

                // Close other dropdowns
                dropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        setDropdownOpen(otherDropdown, false);
                    }
                });

                // Toggle current dropdown
                setDropdownOpen(dropdown, !dropdown.classList.contains(CONFIG.CLASSES.ACTIVE));
            });
        }
    });

    // Close dropdowns when clicking outside
    document.addEventListener(CONFIG.EVENTS.CLICK, function(e) {
        if (!e.target.closest(CONFIG.SELECTORS.DROPDOWN)) {
            dropdowns.forEach(dropdown => setDropdownOpen(dropdown, false));
        }
    });

    // Close dropdowns when pressing Escape
    document.addEventListener(CONFIG.EVENTS.KEYDOWN, function(e) {
        if (e.key === CONFIG.KEYS.ESCAPE) {
            dropdowns.forEach(dropdown => {
                // Return focus to the toggle if it was inside the open menu
                if (dropdown.classList.contains(CONFIG.CLASSES.ACTIVE) && dropdown.contains(document.activeElement)) {
                    dropdown.querySelector(CONFIG.SELECTORS.DROPDOWN_TOGGLE).focus();
                }
                setDropdownOpen(dropdown, false);
            });
        }
    });
}

/**
 * Opens or closes a dropdown and keeps its toggle's aria-expanded in sync
 *
 * @param {HTMLElement} dropdown - The .dropdown element
 * @param {boolean} open - Whether the dropdown should be open
 */
function setDropdownOpen(dropdown, open) {
    dropdown.classList.toggle(CONFIG.CLASSES.ACTIVE, open);
    const toggle = dropdown.querySelector(CONFIG.SELECTORS.DROPDOWN_TOGGLE);
    if (toggle) toggle.setAttribute('aria-expanded', String(open));
}

