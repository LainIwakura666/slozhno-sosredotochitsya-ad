const themeButtons = document.querySelectorAll('.header__theme-menu-button');
const bodyElement = document.body;

const THEME_CLASSES = ['theme_light', 'theme_dark'];
const STORAGE_KEY = 'theme';

function getThemeFromButton(button) {
    if (button.classList.contains('header__theme-menu-button_type_light')) {
        return 'light';
    }
    if (button.classList.contains('header__theme-menu-button_type_dark')) {
        return 'dark';
    }
    return 'auto';
}

function clearActiveButtons() {
    themeButtons.forEach((btn) => {
        btn.classList.remove('header__theme-menu-button_active');
    });
}

function applyTheme(theme) {
    THEME_CLASSES.forEach((cls) => bodyElement.classList.remove(cls));

    if (theme === 'light') {
        bodyElement.classList.add('theme_light');
    } else if (theme === 'dark') {
        bodyElement.classList.add('theme_dark');
    }
}

function persistTheme(theme) {
    localStorage.setItem(STORAGE_KEY, theme);
}

function markButtonActive(button) {
    button.classList.add('header__theme-menu-button_active');
}

function handleThemeButtonClick(button) {
    const theme = getThemeFromButton(button);

    applyTheme(theme);
    persistTheme(theme);
    clearActiveButtons();
    markButtonActive(button);
}

function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEY) || 'auto';

    applyTheme(savedTheme);
    clearActiveButtons();

    const activeButton = document.querySelector(
        `.header__theme-menu-button_type_${savedTheme}`
    );

    if (activeButton) {
        markButtonActive(activeButton);
    }
}

themeButtons.forEach((button) => {
    button.addEventListener('click', () => handleThemeButtonClick(button));
});

initTheme();
