import { useEffect, useRef } from 'react';
import Button from '~/components/ui/Button/Button';
import Logo from '~/components/ui/Logo/Logo';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { contact } from '~/config/site';
import { contactTitle } from './Contact.data';
import { animateContact } from './Contact.motion';
import styles from './Contact.module.scss';

/** The last screen, on Midnight: it grows into view while the photo above it shrinks away. */
export default function Contact() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => animateContact(root.current!), []);

  return (
    <section
      ref={root}
      id="contact"
      className={styles.contact}
      data-theme="day"
      data-photo
      aria-labelledby="contact-title"
    >
      {/* The header keeps its day colours here, only the content is in the night theme. */}
      <div className={styles.content} data-theme="night" data-part="content">
        <div className={styles.logo} data-part="logo">
          <Logo />
        </div>
        <h2 id="contact-title" className="text-tagline" data-part="title">
          <SplitWords isMasked>{contactTitle}</SplitWords>
        </h2>
        <a href={contact.phone.href} className={styles.phone} data-part="phone">
          <SplitWords isMasked byLetter>
            {contact.phone.label}
          </SplitWords>
        </a>
        <address className={styles.address} data-part="address">
          <span className={styles.office}>
            <SplitWords isMasked>{contact.office}</SplitWords>
          </span>
          {contact.address.map((line) => (
            <span key={line}>
              <SplitWords isMasked>{line}</SplitWords>
            </span>
          ))}
        </address>
        <div data-part="call">
          <Button href="/contact" variant="outline">
            Book a call
          </Button>
        </div>
      </div>
    </section>
  );
}
