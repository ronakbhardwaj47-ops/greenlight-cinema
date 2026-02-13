// Theme Management Utility
// Handles dark/light mode switching for CinemaLux theme

export class ThemeManager {
  constructor() {
    this.theme = this.getStoredTheme() || 'dark'; // Default to dark mode
    this.applyTheme(this.theme);
  }

  getStoredTheme() {
    try {
      return localStorage.getItem('cinema-theme');
    } catch (e) {
      return null;
    }
  }

  storeTheme(theme) {
    try {
      localStorage.setItem('cinema-theme', theme);
    } catch (e) {
      // Fallback if localStorage is not available
      console.warn('Unable to store theme preference');
    }
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    this.theme = theme;
    this.storeTheme(theme);
  }

  toggleTheme() {
    const newTheme = this.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme(newTheme);
    return newTheme;
  }

  getCurrentTheme() {
    return this.theme;
  }

  isDarkMode() {
    return this.theme === 'dark';
  }
}

// Singleton instance for global use
export const themeManager = new ThemeManager();