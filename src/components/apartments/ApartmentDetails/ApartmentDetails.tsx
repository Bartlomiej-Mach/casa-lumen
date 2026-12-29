import type { CollectionEntry } from 'astro:content';
import Image from '~/components/ui/Image/Image';
import Section from '~/components/ui/Section/Section';
import { getOutdoorName, typeLabels } from '~/config/apartments';
import { formatArea, formatFloor, formatPrice } from '~/utils/format';
import type { ImageSource } from '~/utils/image';
import styles from './ApartmentDetails.module.scss';

interface Props {
  apartment: CollectionEntry<'apartments'>;
  plan: ImageSource;
}

export default function ApartmentDetails({ apartment: { id, data }, plan }: Props) {
  const details = [
    ['Price', formatPrice(data.price)],
    ['Type', typeLabels[data.type]],
    ['Block', data.block],
    ['Floor', formatFloor(data.floor)],
    ['Bedrooms', data.bedrooms],
    ['Bathrooms', data.bathrooms],
    ['Interior', formatArea(data.area)],
    [getOutdoorName(data.floor), formatArea(data.outdoorArea)],
    ['Ready in', data.ready],
  ] as const;

  return (
    <Section as="article">
      <a href="/apartments">All apartments</a>
      <h1 className="text-section">Apartment {id}</h1>
      <p>{data.summary}</p>
      <div className={styles.plan}>
        <Image src={plan} alt={`Floor plan of apartment ${id}`} priority />
      </div>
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
