// Управление темой (светлая/темная)

const Theme = {
    /**
     * Инициализация темы при загрузке страницы
     */
    init() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.setTheme(savedTheme);
        this.updateThemeToggle(savedTheme);
    },

    /**
     * Установка темы
     */
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateThemeToggle(theme);
    },

    /**
     * Переключение темы
     */
    toggle() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    },

    /**
     * Обновление иконки переключателя темы
     */
    updateThemeToggle(theme) {
        const themeToggle = document.querySelector('.theme-toggle .theme-icon');
        if (themeToggle) {
            themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
        }
    },

    /**
     * Получение текущей темы
     */
    getCurrentTheme() {
        return document.documentElement.getAttribute('data-theme') || 'light';
    },
};

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    Theme.init();

    // Обработчик клика на переключатель темы
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            Theme.toggle();
        });
    }
});

