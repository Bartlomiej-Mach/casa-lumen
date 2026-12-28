import type { CollectionEntry } from 'astro:content';
import Image from '~/components/ui/Image/Image';
import Section from '~/components/ui/Section/Section';
import { formatArea, formatPrice } from '~/utils/format';
import type { ImageSource } from '~/utils/image';
import styles from './ApartmentDetails.module.scss';

interface Props {
  apartment: CollectionEntry<'apartments'>;
  cover?: { src: ImageSource; alt: string } | undefined;
}

export default function ApartmentDetails({ apartment: { data }, cover }: Props) {
  const details = [
    ['Price', formatPrice(data.price)],
    ['Status', data.status],
    ['Type', data.type],
    ['Floor', data.floor === 0 ? 'Ground' : data.floor],
    ['Bedrooms', data.bedrooms],
    ['Bathrooms', data.bathrooms],
    ['Interior', formatArea(data.area)],
    [data.type === 'garden' ? 'Garden' : 'Terrace', formatArea(data.outdoorArea)],
  ] as const;

  return (
    <Section as="article">
      <a href="/apartments">All apartments</a>
      <h1 className="text-section">{data.name}</h1>
      <p>{data.summary}</p>
      <Image
        src={cover?.src}
        alt={cover?.alt ?? `${data.name}, main photo`}
        width={1728}
        height={972}
        priority
      />
      <dl className={styles.details}>
        {details.map(([term, value]) => (
          <div key={term}>
            <dt className="text-label-sm">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
