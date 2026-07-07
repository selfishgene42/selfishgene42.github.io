import { useState } from 'react';
import { BiLogoGithub, BiLogoLinkedin } from 'react-icons/bi';
import { FaBars, FaTimes } from 'react-icons/fa';
import navLinks from '../data/navLinks';
import useScrollSpy from '../hooks/useScrollSpy';

const sectionIds = navLinks.map((link) => link.id);

export default function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const activeId = useScrollSpy(sectionIds);

  function toggleMobileNav() {
    setMobileNavOpen((prev) => !prev);
    document.body.classList.toggle('mobile-nav-active');
  }

  function closeMobileNav() {
    setMobileNavOpen(false);
    document.body.classList.remove('mobile-nav-active');
  }

  function handleNavClick(e, id) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      closeMobileNav();
    }
  }

  return (
    <>
      <button
        type="button"
        className="mobile-nav-toggle d-xl-none"
        onClick={toggleMobileNav}
      >
        {mobileNavOpen ? <FaTimes /> : <FaBars />}
      </button>

      <header id="header">
        <div className="d-flex flex-column">
          <div className="profile">
            <div className="social-links mt-3 text-center">
              <a href="https://github.com/arafdy" target="_blank" rel="noopener noreferrer">
                <BiLogoGithub />
              </a>
              <a href="https://www.linkedin.com/in/arafdy" target="_blank" rel="noopener noreferrer">
                <BiLogoLinkedin />
              </a>
            </div>
          </div>

          <nav className="nav-menu">
            <ul>
              {navLinks.map(({ id, label, Icon }) => (
                <li key={id} className={activeId === id ? 'active' : ''}>
                  <a href={`#${id}`} onClick={(e) => handleNavClick(e, id)}>
                    <Icon /> <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
