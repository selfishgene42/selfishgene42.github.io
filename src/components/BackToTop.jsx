import { useState, useEffect } from 'react';
import { FaChevronUp } from 'react-icons/fa';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 100);
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <a
      href="#"
      className="back-to-top"
      style={{ display: visible ? 'block' : 'none' }}
      onClick={(e) => {
        e.preventDefault();
        scrollToTop();
      }}
    >
      <FaChevronUp />
    </a>
  );
}
