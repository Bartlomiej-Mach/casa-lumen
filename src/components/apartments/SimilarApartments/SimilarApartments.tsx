import { useRef } from 'react';
import ApartmentCard, { type Apartment } from '~/components/apartments/ApartmentCard/ApartmentCard';
import Button from '~/components/ui/Button/Button';
import { useStaggeredArrival } from '~/hooks/useStaggeredArrival';
import styles from './SimilarApartments.module.scss';

interface Props {
  apartments: Apartment[];
}

/** Cards that come in behind the title on the arch, see SimilarTitle. */
export default function SimilarApartments({ apartments }: Props) {
  const grid = useRef<HTMLUListElement>(null);
  useStaggeredArrival(grid);

  return (
    <section className={styles.section} aria-labelledby="similar-title">
      <ul ref={grid} className={styles.grid} role="list">
        {apartments.map((apartment) => (
          <li key={apartment.id}>
            <ApartmentCard apartment={apartment} />
          </li>
        ))}
      </ul>
      <Button href="/apartments" variant="outline">
        View all
      </Button>
    </section>
  );
}
