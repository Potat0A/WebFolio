// ============================================
// SOUND SYSTEM
// ============================================
let sounds = {
    clickGeneral: null,
    clickClose: null,
    hover: null,  // collapsible_open for window opens
    lightMode: null,
    darkMode: null,
    frogHover: null,
    bgm: null,
    clickSfx: null,  // For sound toggle button
    star: null  // For star hover
};

let soundsEnabled = true;  // Audio on by default

// Initialize sounds when Howler is available
function initSounds() {
    if (typeof Howl === 'undefined') {
        console.warn('Howler.js not loaded, sounds will be disabled');
        return;
    }

    // Map sounds to specific actions as requested
    sounds.clickGeneral = new Howl({
        src: ['sounds/click_general.mp3'],  // For general clicks
        volume: 0.2
    });

    sounds.clickClose = new Howl({
        src: ['sounds/click_close.mp3'],  // When sub-window closes
        volume: 0.4
    });

    sounds.hover = new Howl({
        src: ['sounds/collapsible_open.mp3'],  // When sub-window opens
        volume: 0.3
    });

    sounds.lightMode = new Howl({
        src: ['sounds/lightmode.mp3'],  // Theme switch
        volume: 0.2
    });

    sounds.darkMode = new Howl({
        src: ['sounds/darkmode.mp3'],  // Theme switch
        volume: 0.2
    });

    sounds.frogHover = new Howl({
        src: ['sounds/froghover.mp3'],  // Frog hover
        volume: 0.25
    });

    sounds.bgm = new Howl({
        src: ['sounds/bgm.mp3'],  // Background music
        volume: 0.5,
        loop: true
    });

    sounds.clickSfx = new Howl({
        src: ['sounds/click_sfx.mp3'],  // Sound toggle button
        volume: 0.3
    });

    sounds.star = new Howl({
        src: ['sounds/star.mp3'],  // Star hover
        volume: 0.3
    });

    // Load sound preference from localStorage (default to true if not set)
    const savedSoundPref = localStorage.getItem('soundsEnabled');
    if (savedSoundPref === null) {
        soundsEnabled = true;  // Default to ON
        localStorage.setItem('soundsEnabled', 'true');
    } else {
        soundsEnabled = savedSoundPref === 'true';
    }

    if (!soundsEnabled && window.Howler) {
        Howler.mute(true);
    }

    // Set initial icon based on sound state
    updateSoundIcon();
}

function updateSoundIcon() {
    const soundIconLight = document.getElementById('sound-icon-light');
    const soundIconDark = document.getElementById('sound-icon-dark');

    if (soundIconLight && soundIconDark) {
        if (soundsEnabled) {
            soundIconLight.src = 'static/img/sfx_on_light.webp';
            soundIconDark.src = 'static/img/sfx_on_dark.webp';
            soundIconLight.alt = 'sound on';
            soundIconDark.alt = 'sound on';
        } else {
            soundIconLight.src = 'static/img/sfx_off_light.jpg';
            soundIconDark.src = 'static/img/sfx_off_dark.webp';
            soundIconLight.alt = 'sound off';
            soundIconDark.alt = 'sound off';
        }
    }
}

function playSound(soundName) {
    if (soundsEnabled && sounds[soundName]) {
        sounds[soundName].play();
    }
}

// ============================================
// THEME SYSTEM
// ============================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.className = savedTheme + '-mode';

    // Set wave divider gradient based on theme
    const wavePath = document.querySelector('.wave-path');
    if (wavePath) {
        const gradientUrl = savedTheme === 'dark' ? 'url(#wave-gradient-dark)' : 'url(#wave-gradient-light)';
        wavePath.setAttribute('fill', gradientUrl);
    }
}

function toggleTheme() {
    const body = document.body;
    const isLight = body.classList.contains('light-mode');
    const wavePath = document.querySelector('.wave-path');

    if (isLight) {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
        if (wavePath) {
            wavePath.setAttribute('fill', 'url(#wave-gradient-dark)');
        }
        playSound('darkMode');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
        if (wavePath) {
            wavePath.setAttribute('fill', 'url(#wave-gradient-light)');
        }
        playSound('lightMode');
    }
}

// ============================================
// SOUND TOGGLE
// ============================================
function toggleSound() {
    soundsEnabled = !soundsEnabled;
    localStorage.setItem('soundsEnabled', soundsEnabled);

    if (window.Howler) {
        Howler.mute(!soundsEnabled);
    }

    // Update sound icon images
    updateSoundIcon();

    // Play click_sfx sound when toggling (if enabling sound)
    if (soundsEnabled && sounds.clickSfx) {
        sounds.clickSfx.play();
    }
}

// ============================================
// DRAGGABLE WINDOWS
// ============================================
let draggedWindow = null;
let offsetX = 0;
let offsetY = 0;
let highestZIndex = 10;

function makeDraggable(windowElement) {
    const titlebar = windowElement.querySelector('.window-titlebar');

    if (!titlebar) return;

    titlebar.addEventListener('mousedown', startDrag);

    function startDrag(e) {
        // Don't drag if clicking on close button
        if (e.target.classList.contains('window-close')) return;

        draggedWindow = windowElement;

        // Bring window to front
        highestZIndex++;
        windowElement.style.zIndex = highestZIndex;

        // Get current position
        const rect = windowElement.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        // Remove transform for absolute positioning
        windowElement.style.transform = 'none';
        windowElement.style.left = rect.left + 'px';
        windowElement.style.top = rect.top + 'px';

        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', stopDrag);

        e.preventDefault();
    }

    function drag(e) {
        if (!draggedWindow) return;

        let newX = e.clientX - offsetX;
        let newY = e.clientY - offsetY;

        // Keep window within viewport
        const rect = draggedWindow.getBoundingClientRect();
        const maxX = window.innerWidth - rect.width;
        const maxY = window.innerHeight - rect.height;

        newX = Math.max(0, Math.min(newX, maxX));
        newY = Math.max(0, Math.min(newY, maxY));

        draggedWindow.style.left = newX + 'px';
        draggedWindow.style.top = newY + 'px';
    }

    function stopDrag() {
        draggedWindow = null;
        document.removeEventListener('mousemove', drag);
        document.removeEventListener('mouseup', stopDrag);
    }
}

// ============================================
// WINDOW MANAGEMENT
// ============================================
function openWindow(windowId) {
    const windowElement = document.getElementById(windowId + '-window');
    if (windowElement) {
        windowElement.style.display = 'block';
        highestZIndex++;
        windowElement.style.zIndex = highestZIndex;
        playSound('hover');  // collapsible_open sound when window opens

        // Center window on first open
        if (!windowElement.dataset.positioned) {
            centerWindow(windowElement);
            windowElement.dataset.positioned = 'true';
        }
    }
}

function closeWindow(windowId) {
    const windowElement = document.getElementById(windowId);
    if (windowElement) {
        windowElement.style.display = 'none';
        playSound('clickClose');  // click_close sound when window closes
    }
}

function centerWindow(windowElement) {
    const rect = windowElement.getBoundingClientRect();
    const x = (window.innerWidth - rect.width) / 2;
    const y = (window.innerHeight - rect.height) / 2;

    windowElement.style.left = x + 'px';
    windowElement.style.top = y + 'px';
    windowElement.style.transform = 'none';
}

// ============================================
// FAQ ACCORDION
// ============================================
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            playSound('clickGeneral');

            // Toggle active class
            const isActive = item.classList.contains('active');

            // Close all others
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Open this one if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ============================================
// GALLERY LIGHTBOX
// ============================================
function setupGallery() {
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('close-lightbox');

    document.querySelectorAll('.gallery-img').forEach(img => {
        img.addEventListener('click', () => {
            lightboxImage.src = img.src;
            lightboxCaption.textContent = img.dataset.caption || '';
            lightbox.classList.add('active');
            playSound('clickGeneral');
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        playSound('clickClose');
    }

    closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

// ============================================
// EMAIL COPY TO CLIPBOARD
// ============================================
function setupEmailCopy() {
    const copyButton = document.getElementById('copy-email');
    if (!copyButton) return;

    copyButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText('katzinlimbo@proton.me');
            playSound('clickGeneral');

            // Show temporary notification
            const originalText = copyButton.textContent;
            copyButton.textContent = 'copied! ✅';

            setTimeout(() => {
                copyButton.textContent = originalText;
            }, 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
            alert('Email: katzinlimbo@proton.me');
        }
    });
}

// ============================================
// FROGGERT CHARACTER
// ============================================
let froggertPlaying = false;

function setupFroggert() {
    const froggert = document.getElementById('froggert');
    const froggertImgLight = froggert.querySelector('.theme-light');
    const froggertImgDark = froggert.querySelector('.theme-dark');

    froggert.addEventListener('click', () => {
        froggertPlaying = !froggertPlaying;

        if (froggertPlaying) {
            // Switch to play images
            froggertImgLight.src = 'static/img/froggert_play.webp';
            froggertImgDark.src = 'static/img/froggert_play_dark.webp';
            if (sounds.bgm) {
                sounds.bgm.play();
            }
            playSound('clickGeneral');
        } else {
            // Switch to stop images
            froggertImgLight.src = 'static/img/froggert_stop.webp';
            froggertImgDark.src = 'static/img/froggert_stop_dark.webp';
            if (sounds.bgm) {
                sounds.bgm.stop();
            }
            playSound('clickGeneral');
        }
    });

    froggert.addEventListener('mouseenter', () => {
        playSound('frogHover');
    });
}

// ============================================
// STAR BUTTON (DOWNLOADS)
// ============================================
function setupStarButton() {
    const starButton = document.getElementById('star-icon');

    starButton.addEventListener('click', () => {
        openWindow('downloads');  // Plays collapsible_open sound
    });

    starButton.addEventListener('mouseenter', () => {
        playSound('star');
    });
}

// ============================================
// SETUP ALL WINDOWS
// ============================================
function setupWindows() {
    // Make all windows draggable EXCEPT home window
    const allWindows = document.querySelectorAll('.window');
    allWindows.forEach(window => {
        if (window.id !== 'home-window') {
            makeDraggable(window);
        }
    });

    // Icon button clicks to open windows
    document.querySelectorAll('[data-window-open]').forEach(button => {
        button.addEventListener('click', () => {
            const windowId = button.dataset.windowOpen;
            openWindow(windowId);  // This plays collapsible_open sound
        });
    });

    // Close button clicks
    document.querySelectorAll('[data-close]').forEach(button => {
        button.addEventListener('click', () => {
            const windowId = button.dataset.close;
            closeWindow(windowId);
        });
    });

    // Bring window to front when clicking anywhere on it
    allWindows.forEach(window => {
        window.addEventListener('mousedown', () => {
            highestZIndex++;
            window.style.zIndex = highestZIndex;
        });
    });
}

// ============================================
// SETUP WORK TAGS HOVER SOUND
// ============================================
function setupWorkTags() {
    // Add hover sound to tool and skill boxes in work section
    document.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            playSound('clickGeneral');  // Using clickGeneral for hover.mp3
        });
    });
}

// ============================================
// SETUP LINKS AND GENERAL CLICKS
// ============================================
function setupInteractiveElements() {
    // Add click_general sound to links and other clickable elements
    document.querySelectorAll('a, .link-item, .icon-btn').forEach(element => {
        element.addEventListener('click', () => {
            playSound('clickGeneral');
        });
    });
}

// ============================================
// INITIALIZATION
// ============================================
function init() {
    // Initialize theme
    initTheme();

    // Initialize sounds
    initSounds();

    // Setup all interactive features
    setupWindows();
    setupFAQ();
    setupGallery();
    setupEmailCopy();
    setupFroggert();
    setupStarButton();
    setupWorkTags();
    setupInteractiveElements();

    // Theme toggle button
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Sound toggle button
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
        soundToggle.addEventListener('click', toggleSound);
    }

    // Close ESC key handler for all windows
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close all open content windows (but not home)
            document.querySelectorAll('.content-window').forEach(window => {
                if (window.style.display !== 'none') {
                    window.style.display = 'none';
                    playSound('clickClose');
                }
            });
        }
    });
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Handle page visibility changes (pause bgm when tab is hidden)
document.addEventListener('visibilitychange', () => {
    if (document.hidden && sounds.bgm && froggertPlaying) {
        sounds.bgm.pause();
    } else if (!document.hidden && sounds.bgm && froggertPlaying) {
        sounds.bgm.play();
    }
});
