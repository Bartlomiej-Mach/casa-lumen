import Button from '~/components/ui/Button/Button';
import Section from '~/components/ui/Section/Section';

export default function NotFound() {
  return (
    <Section>
      <h1 className="text-section">Page not found</h1>
      <p>The page may have moved, or the address may be mistyped.</p>
      <Button href="/">Back to the residence</Button>
    </Section>
  );
}
