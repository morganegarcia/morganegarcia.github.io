// Dark and light themes

const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

function isDark() {
    const theme = root.getAttribute('data-theme');

    if (theme) {
        return theme === 'dark';
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function updateThemeLabel() {
    if (themeToggle) {
        themeToggle.setAttribute(
            'aria-label',
            isDark() ? 'Switch to light theme' : 'Switch to dark theme'
        );
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', function () {
        const theme = isDark() ? 'light' : 'dark';

        root.setAttribute('data-theme', theme);

        try {
            localStorage.setItem('theme', theme);
        } catch (error) {}

        updateThemeLabel();
    });

    updateThemeLabel();
}


// Mobile navigation menu

const navToggle = document.getElementById('nav-toggle');
const topbar = document.getElementById('topbar');

if (navToggle && topbar) {
    navToggle.addEventListener('click', function () {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';

        navToggle.setAttribute('aria-expanded', String(!isOpen));
        navToggle.setAttribute(
            'aria-label',
            isOpen ? 'Open menu' : 'Close menu'
        );

        if (isOpen) {
            topbar.removeAttribute('data-nav');
        } else {
            topbar.setAttribute('data-nav', 'open');
        }
    });
}
