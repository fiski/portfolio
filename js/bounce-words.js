/**
 * Initializes bouncing word animation with random positions and velocities
 * Words bounce off the container walls and off each other
 */
function initBounceWords() {
    const words = Array.from(document.querySelectorAll(CONFIG.SELECTORS.BOUNCE_WORDS));
    const container = document.querySelector(CONFIG.SELECTORS.BOUNCE_CONTAINER);
    if (!container || !words.length) return;

    let bounds = { width: container.clientWidth, height: container.clientHeight };
    const wordStates = [];

    /**
     * Checks whether two word states overlap (axis-aligned boxes)
     *
     * @param {Object} a - First word state
     * @param {Object} b - Second word state
     * @returns {boolean} True if the boxes overlap
     */
    function overlaps(a, b) {
        return a.x < b.x + b.width && a.x + a.width > b.x &&
            a.y < b.y + b.height && a.y + a.height > b.y;
    }

    /**
     * Returns a random velocity component within the configured max speed
     *
     * @returns {number} Velocity in pixels per frame
     */
    function randomVelocity() {
        return (Math.random() - 0.5) * 2 * CONFIG.BOUNCE.MAX_SPEED;
    }

    // Initialize each word with a random, preferably non-overlapping, position
    words.forEach((word) => {
        const state = {
            width: word.offsetWidth,
            height: word.offsetHeight,
            x: 0,
            y: 0,
            dx: randomVelocity(),
            dy: randomVelocity()
        };

        for (let attempt = 0; attempt < CONFIG.BOUNCE.PLACEMENT_ATTEMPTS; attempt++) {
            state.x = Math.random() * Math.max(0, bounds.width - state.width);
            state.y = Math.random() * Math.max(0, bounds.height - state.height);
            if (!wordStates.some((other) => overlaps(state, other))) break;
        }

        wordStates.push(state);
        updateWordPosition(word, state);
    });

    /**
     * Updates the CSS transform position of a word element
     *
     * @param {HTMLElement} word - The word DOM element to update
     * @param {Object} state - Position state object
     * @param {number} state.x - X coordinate in pixels
     * @param {number} state.y - Y coordinate in pixels
     */
    function updateWordPosition(word, state) {
        word.style.transform = `translate(${state.x}px, ${state.y}px)`;
    }

    /**
     * Bounces a word off the container walls and keeps it inside
     *
     * @param {Object} state - Word state to update
     */
    function bounceOffWalls(state) {
        const maxX = Math.max(0, bounds.width - state.width);
        const maxY = Math.max(0, bounds.height - state.height);

        if (state.x <= 0) state.dx = Math.abs(state.dx);
        if (state.x >= maxX) state.dx = -Math.abs(state.dx);
        if (state.y <= 0) state.dy = Math.abs(state.dy);
        if (state.y >= maxY) state.dy = -Math.abs(state.dy);

        state.x = Math.max(0, Math.min(state.x, maxX));
        state.y = Math.max(0, Math.min(state.y, maxY));
    }

    /**
     * Resolves a collision between two words: pushes them apart along the
     * axis of least overlap and swaps their velocities on that axis
     * (an elastic collision between equal masses)
     *
     * @param {Object} a - First word state
     * @param {Object} b - Second word state
     */
    function resolveCollision(a, b) {
        const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);

        if (overlapX < overlapY) {
            const direction = a.x < b.x ? -1 : 1;
            a.x += direction * overlapX / 2;
            b.x -= direction * overlapX / 2;
            // Only swap if they are moving towards each other
            if ((b.dx - a.dx) * direction > 0) {
                [a.dx, b.dx] = [b.dx, a.dx];
            }
        } else {
            const direction = a.y < b.y ? -1 : 1;
            a.y += direction * overlapY / 2;
            b.y -= direction * overlapY / 2;
            if ((b.dy - a.dy) * direction > 0) {
                [a.dy, b.dy] = [b.dy, a.dy];
            }
        }
    }

    // Visitors who ask for reduced motion see the words standing still
    const reducedMotion = window.matchMedia(CONFIG.MEDIA.REDUCED_MOTION);
    let isRunning = false;

    /**
     * Main animation loop that updates word positions and handles collisions
     * Recursively calls itself using requestAnimationFrame for smooth 60fps animation
     * Stops when the visitor turns on reduced motion
     */
    function animate() {
        if (reducedMotion.matches) {
            isRunning = false;
            return;
        }

        wordStates.forEach((state) => {
            state.x += state.dx;
            state.y += state.dy;
        });

        for (let i = 0; i < wordStates.length; i++) {
            for (let j = i + 1; j < wordStates.length; j++) {
                if (overlaps(wordStates[i], wordStates[j])) {
                    resolveCollision(wordStates[i], wordStates[j]);
                }
            }
        }

        wordStates.forEach((state, index) => {
            bounceOffWalls(state);
            updateWordPosition(words[index], state);
        });

        requestAnimationFrame(animate);
    }

    /**
     * Re-measures the container and words after layout changes
     */
    function measure() {
        bounds = { width: container.clientWidth, height: container.clientHeight };
        wordStates.forEach((state, index) => {
            state.width = words[index].offsetWidth;
            state.height = words[index].offsetHeight;
            // Keep still words inside the container when it shrinks
            if (!isRunning) {
                bounceOffWalls(state);
                updateWordPosition(words[index], state);
            }
        });
    }

    /**
     * Starts the animation loop unless it is already running or the visitor
     * prefers reduced motion
     */
    function start() {
        if (isRunning || reducedMotion.matches) return;
        isRunning = true;
        animate();
    }

    // Keep bounds and word sizes in sync with resizes and the web font loading
    window.addEventListener(CONFIG.EVENTS.RESIZE, measure);
    if (document.fonts) document.fonts.ready.then(measure);

    // Resume if the visitor turns reduced motion off; animate() stops itself
    // when it is turned on
    reducedMotion.addEventListener(CONFIG.EVENTS.CHANGE, start);

    start();
}

// Initialize when the page loads
document.addEventListener(CONFIG.EVENTS.DOM_CONTENT_LOADED, initBounceWords);
