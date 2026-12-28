import type { CollectionEntry } from 'astro:content';
import Section from '~/components/ui/Section/Section';
import { formatArea, formatPrice } from '~/utils/format';
import styles from './ApartmentList.module.scss';

interface Props {
  apartments: CollectionEntry<'apartments'>[];
}

export default function ApartmentList({ apartments }: Props) {
  return (
    <Section>
      <h1 className="text-section">Apartments</h1>
      <ul className={styles.list} role="list">
        {apartments.map(({ id, data }) => (
          <li key={id}>
            <a className="text-h3" href={`/apartments/${id}`}>
              {data.name}
            </a>
            <p>
              {data.bedrooms} bed, {formatArea(data.area)}, {formatPrice(data.price)}, {data.status}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
