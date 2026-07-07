import { useRef } from 'react';
import useTyped from '../hooks/useTyped';

export default function Hero() {
  const typedRef = useRef(null);

  useTyped(typedRef, {
    strings: ['a Software Engineer', 'an Integration Analyst', 'an IoT Developer'],
    loop: true,
    typeSpeed: 100,
    backSpeed: 50,
    backDelay: 2000,
  });

  return (
    <section id="hero" className="d-flex flex-column justify-content-center align-items-center">
      <div className="hero-container" data-aos="fade-in">
        <h1>Rafdy Amestira</h1>
        <p>I&apos;m <span ref={typedRef}></span></p>
      </div>
    </section>
  );
}
