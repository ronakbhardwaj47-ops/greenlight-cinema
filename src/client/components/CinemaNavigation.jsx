import React, { useEffect, useState } from 'react';
import { themeManager } from '../utils/theme.js';

export default function CinemaNavigation({ currentView, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(themeManager.getCurrentTheme());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleThemeToggle = () => {
    const newTheme = themeManager.toggleTheme();
    setCurrentTheme(newTheme);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'scripts', label: 'Scripts', icon: '📄' },
    { id: 'analysis', label: 'Analytics', icon: '📊' },
    { id: 'executive', label: 'Executive', icon: '🎯' },
    { id: 'mylist', label: 'My List', icon: '📋' }
  ];

  return (
    <nav className={`cinema-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="cinema-container">
        <div className="cinema-nav-content">
          <a 
            href="#" 
            className="cinema-nav-brand"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            GreenLight Studio
          </a>

          <ul className="cinema-nav-links">
            {navItems.map(item => (
              <li key={item.id}>
                <a
                  href="#"
                  className={`cinema-nav-link ${currentView === item.id ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                >
                  <span className="cinema-nav-icon">{item.icon}</span>
                  {item.label}
                </a>
              </li>
            ))}
            
            <li>
              <button
                className="cinema-btn cinema-btn-primary cinema-btn-small"
                onClick={() => onNavigate('submit')}
              >
                + Submit Script
              </button>
            </li>
            
            <li>
              <button
                className="cinema-theme-toggle"
                onClick={handleThemeToggle}
                title={`Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {currentTheme === 'dark' ? '☀️' : '🌙'}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}