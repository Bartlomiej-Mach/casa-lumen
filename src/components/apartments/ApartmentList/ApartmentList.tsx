import { useEffect, useMemo, useRef, useState } from 'react';
import ApartmentCard, { type Apartment } from '~/components/apartments/ApartmentCard/ApartmentCard';
import ApartmentFilters from '~/components/apartments/ApartmentFilters/ApartmentFilters';
import PhotoCard from '~/components/apartments/PhotoCard/PhotoCard';
import PagePath from '~/components/layout/PagePath/PagePath';
import Button from '~/components/ui/Button/Button';
import Image from '~/components/ui/Image/Image';
import RollingValue from '~/components/ui/RollingValue/RollingValue';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { useGridMotion } from '~/hooks/useGridMotion';
import { useStaggeredArrival } from '~/hooks/useStaggeredArrival';
import { refreshScrollScenes } from '~/scripts/motion';
import type { ImageSource } from '~/utils/image';
import { stories, type Story } from './ApartmentList.data';
import {
  applyFilters,
  getOptions,
  isNarrowed,
  noFilters,
  readFilters,
  writeFilters,
  type Filters,
} from './ApartmentList.filters';
import styles from './ApartmentList.module.scss';

interface Props {
  apartments: Apartment[];
  photos: { flowers: ImageSource; stories: Record<Story['id'], ImageSource> };
}

const path = [{ label: 'Home', href: '/' }, { label: 'Apartments' }];

export default function ApartmentList({ apartments, photos }: Props) {
  const grid = useRef<HTMLUListElement>(null);
  const [filters, setFilters] = useState(noFilters);
  const rememberPlaces = useGridMotion(grid);
  // The title and the filters come first.
  useStaggeredArrival(grid, 700);

  // The page is built without filters, the ones from the address come right after it loads.
  useEffect(() => setFilters(readFilters(window.location.search)), []);

  const homes = useMemo(() => applyFilters(apartments, filters), [apartments, filters]);
  const options = useMemo(() => getOptions(apartments, filters), [apartments, filters]);

  // The page got shorter or longer, so the scenes under the list have moved.
  useEffect(refreshScrollScenes, [homes]);

  const change = (next: Filters) => {
    rememberPlaces();
    setFilters(next);
    const { pathname } = window.location;
    window.history.replaceState(window.history.state, '', pathname + writeFilters(next));
  };

  const cards = homes.map((apartment, index) => (
    <li key={apartment.id} data-key={apartment.id}>
      <ApartmentCard apartment={apartment} priority={index < 3} />
    </li>
  ));

  // The photos break up the long list; among a few results they would only be in the way.
  if (!isNarrowed(filters)) {
    stories.forEach(({ id, title, text, position }) =>
      cards.splice(
        position,
        0,
        <li key={id} data-key={id}>
          <PhotoCard photo={photos.stories[id]} title={title} text={text} />
        </li>,
      ),
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.flowers}>
        <Image src={photos.flowers} alt="" priority />
      </div>
      <PagePath items={path} />

      <div className={styles.heading}>
        <h1>
          <SplitWords isMasked byLetter>
            Apartments
          </SplitWords>
        </h1>
        <p className={styles.count}>
          <span aria-hidden="true">
            <RollingValue value={homes.length} />
          </span>
          <span className="visually-hidden" role="status">
            {homes.length} {homes.length === 1 ? 'apartment' : 'apartments'}
          </span>
        </p>
      </div>

      <ApartmentFilters filters={filters} options={options} onChange={change} />

      {homes.length > 0 ? (
        <ul ref={grid} className={styles.grid} role="list">
          {cards}
        </ul>
      ) : (
        <div className={styles.empty}>
          <p className="text-tagline">No home matches these filters.</p>
          <Button variant="outline" onClick={() => change(noFilters)}>
            Show all apartments
          </Button>
        </div>
      )}
    </section>
  );
}
