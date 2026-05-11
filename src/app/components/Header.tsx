'use client';

import { useState, useEffect } from 'react';
import { Sun, Moon, Search, X, Zap } from 'lucide-react';
import styles from './Header.module.css';

interface HeaderProps {
  editorias: string[];
  editoriaAtiva: string;
  onEditoriaChange: (editoria: string) => void;
  onSearch: (query: string) => void;
}

export default function Header({ editorias, editoriaAtiva, onEditoriaChange, onSearch }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('atualizae-theme');
    if (saved === 'dark') {
      setDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('atualizae-theme', next ? 'dark' : 'light');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setSearchOpen(false);
  };

  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      {/* Top bar */}
      <div className={styles.topBar}>
        <span className={styles.date}>{dateStr}</span>
        <div className={styles.topActions}>
          <button
            className={styles.iconButton}
            onClick={toggleDarkMode}
            aria-label="Alternar tema"
            title={darkMode ? 'Modo claro' : 'Modo escuro'}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>

      {/* Brand bar */}
      <div className={styles.brandBar}>
        <button
          className={styles.mobileMenuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`} />
        </button>

        <h1 className={styles.logo}>
          <Zap size={24} className={styles.logoIcon} />
          Atualizaê
        </h1>

        <div className={styles.searchArea}>
          {searchOpen ? (
            <form onSubmit={handleSearch} className={styles.searchForm}>
              <input
                type="text"
                placeholder="Buscar notícias..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
                autoFocus
              />
              <button type="submit" className={styles.searchSubmit}>
                <Search size={16} />
              </button>
              <button
                type="button"
                className={styles.searchClose}
                onClick={() => { setSearchOpen(false); setSearchQuery(''); onSearch(''); }}
              >
                <X size={16} />
              </button>
            </form>
          ) : (
            <button
              className={styles.iconButton}
              onClick={() => setSearchOpen(true)}
              aria-label="Buscar"
            >
              <Search size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Nav bar */}
      <nav className={`${styles.navBar} ${menuOpen ? styles.navBarOpen : ''}`}>
        <div className={styles.navContent}>
          <button
            className={`${styles.navItem} ${editoriaAtiva === '' ? styles.navItemActive : ''}`}
            onClick={() => { onEditoriaChange(''); setMenuOpen(false); }}
          >
            Todas
          </button>
          {editorias.map((ed) => (
            <button
              key={ed}
              className={`${styles.navItem} ${editoriaAtiva === ed ? styles.navItemActive : ''}`}
              onClick={() => { onEditoriaChange(ed); setMenuOpen(false); }}
            >
              {ed}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
