import PagePath from '~/components/layout/PagePath/PagePath';
import RollingText from '~/components/ui/RollingText/RollingText';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { contact } from '~/config/site';
import styles from './ContactDetails.module.scss';

/** Top of the page: a large title and three ways to reach the office. */
export default function ContactDetails() {
  return (
    <section className={styles.section} aria-labelledby="contact-us-title">
      <PagePath items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

      <h1 id="contact-us-title" className={styles.title}>
        <SplitWords isMasked byLetter>
          Contact us
        </SplitWords>
      </h1>

      <dl className={styles.details}>
        <div>
          <dt>Write to us</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>
              <RollingText>{contact.email}</RollingText>
            </a>
          </dd>
        </div>
        <div>
          <dt>{contact.office}</dt>
          {contact.address.map((line) => (
            <dd key={line}>{line}</dd>
          ))}
        </div>
        <div>
          <dt>Talk to us</dt>
          {[contact.phone, contact.whatsapp].map(({ label, href }) => (
            <dd key={label}>
              <a href={href}>
                <RollingText>{label}</RollingText>
              </a>
            </dd>
          ))}
        </div>
      </dl>
    </section>
  );
}
