import { useEffect, useState } from 'react';
import { TbMenu2, TbX } from 'react-icons/tb';
import navLinks from '../data/navLinks';
import { profile, socialLinks } from '../data/profile';
import useScrollSpy from '../hooks/useScrollSpy';

// 'top' is the hero; it has no nav link, so nothing is highlighted there.
const sectionIds = ['top', ...navLinks.map((link) => link.id)];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={closeMenu}>
          {profile.name}
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <TbX /> : <TbMenu2 />}
        </button>

        <nav id="site-nav" className="site-nav" aria-label="Primary">
          <ul className="nav-list">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={activeId === id ? 'is-active' : undefined}
                  aria-current={activeId === id ? 'true' : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="nav-social">
            {socialLinks.map(({ label, url, Icon }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
