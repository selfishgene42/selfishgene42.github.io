import { FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import SectionTitle from './SectionTitle';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <SectionTitle title="Contact" />

        <div className="row" data-aos="fade-in">
          <div className="col-lg-12 d-flex align-items-stretch">
            <div className="info">
              <div className="address">
                <FaMapMarkerAlt />
                <h4>Location:</h4>
                <p>Indonesia, Jakarta Timur</p>
              </div>

              <div className="email">
                <FaEnvelope />
                <h4>Email:</h4>
                <p>
                  <a href="mailto:rafdyamestira@gmail.com">rafdyamestira@gmail.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
