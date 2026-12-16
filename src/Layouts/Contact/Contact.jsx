import Mailto from '../../Components/Buttons/Mailto.jsx';
import './Contact.css';
import SecondaryButton from '../../Components/Buttons/SecondaryButton.jsx';
import Socials from '../../Components/Socials/Socials.jsx';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-container">
        <div className="contact-intro">
          <h2 className="contact-title">Let&apos;s Connect</h2>
          <p>
            Get in touch with me in a way that works best for you! Email me
            directly at{' '}
            <span className="email-address">
              <Mailto
                className="email-link"
                label="malikfelix50@gmail.com"
                mailto="mailto:malikfelix50@gmail.com"
              />
            </span>
            {' '}or schedule a call below. Looking forward to hearing from you!
          </p>
          <div className="contact-info">
            <div className="contact-cta">
              <Link to="https://calendly.com/malikfelix50">
                <SecondaryButton className="cta-contact-button">
                  Schedule a call
                </SecondaryButton>
              </Link>
            </div>
            <Socials />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
