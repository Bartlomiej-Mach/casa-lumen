import Button from '~/components/ui/Button/Button';
import Section from '~/components/ui/Section/Section';
import { contact } from '~/config/site';
import styles from './ContactDetails.module.scss';

export default function ContactDetails() {
  return (
    <Section>
      <h1 className="text-section">Contact</h1>
      <p className="text-tagline">Call us and choose a day to see the homes.</p>
      <dl className={styles.details}>
        <div>
          <dt>Phone</dt>
          <dd>{contact.phone.label}</dd>
        </div>
        <div>
          <dt>{contact.office}</dt>
          <dd>{contact.address.join(', ')}</dd>
        </div>
        <div>
          <dt>Opening hours</dt>
          <dd>{contact.hours}</dd>
        </div>
      </dl>
      <Button href={contact.phone.href}>Call the office</Button>
    </Section>
  );
}
