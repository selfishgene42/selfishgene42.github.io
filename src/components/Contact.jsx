import { TbArrowUpRight, TbMapPin } from 'react-icons/tb';
import SectionTitle from './SectionTitle';
import { profile, socialLinks } from '../data/profile';

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionTitle index="04" title="Contact" />

        <div className="contact-body" data-reveal>
          <p className="contact-lede">
            Open to hybrid and remote roles across APAC. The best way to reach me is by email.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
            <TbArrowUpRight aria-hidden="true" />
          </a>

          <ul className="contact-meta">
            <li>
              <TbMapPin aria-hidden="true" /> {profile.location}
            </li>
            {socialLinks.map(({ label, url, Icon }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
