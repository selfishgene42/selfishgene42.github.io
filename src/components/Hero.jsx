import { useRef } from 'react';
import { TbArrowRight } from 'react-icons/tb';
import { profile } from '../data/profile';
import useTyped from '../hooks/useTyped';

// Static version of the typed line for screen readers.
const rolesText = `I'm ${profile.roles.join(', ').replace(/, (?=[^,]*$)/, ' and ')}`;

export default function Hero() {
  const typedRef = useRef(null);

  useTyped(typedRef, {
    strings: profile.roles,
    loop: true,
    typeSpeed: 70,
    backSpeed: 35,
    backDelay: 2200,
  });

  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-text" data-reveal>
          <p className="eyebrow">
            <span>Based in {profile.location}</span>
            <span className="eyebrow-status">
              <span className="status-dot" aria-hidden="true"></span>
              {profile.openTo}
            </span>
          </p>
          <h1 className="hero-title">{profile.name}</h1>
          <p className="hero-role">
            <span className="sr-only">{rolesText}</span>
            <span aria-hidden="true">
              I&apos;m <span ref={typedRef} className="typed"></span>
            </span>
          </p>
          <p className="hero-lede">
            Senior DevOps/SRE engineer at Accenture, focused on cloud migration, platform
            modernization and keeping production stable. Roots in embedded systems and IoT.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View projects <TbArrowRight aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <figure className="hero-portrait" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width="800"
            height="800"
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}
