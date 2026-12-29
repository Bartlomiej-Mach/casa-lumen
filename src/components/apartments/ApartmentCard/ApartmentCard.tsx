import Image from '~/components/ui/Image/Image';
import RollingText from '~/components/ui/RollingText/RollingText';
import { getOutdoorName, typeLabels, type ApartmentType } from '~/config/apartments';
import { cx } from '~/utils/cx';
import { formatArea, formatFloor } from '~/utils/format';
import type { ImageSource } from '~/utils/image';
import styles from './ApartmentCard.module.scss';

export interface Apartment {
  /** Its number, for example 101. */
  id: string;
  type: ApartmentType;
  block: string;
  floor: number;
  bedrooms: number;
  area: number;
  outdoorArea: number;
  ready: string;
  plan: ImageSource;
}

interface Props {
  apartment: Apartment;
  /** On the first screen: the plan loads at once. */
  priority?: boolean;
}

/** The whole card is a link. On hover it lifts and all its texts roll letter by letter, like in a button. */
export default function ApartmentCard({ apartment, priority = false }: Props) {
  const { id, type, block, floor, bedrooms, area, outdoorArea, ready, plan } = apartment;

  return (
    <a href={`/apartments/${id}`} className={styles.card}>
      <p className="text-label">
        <RollingText isStaggered>{typeLabels[type]}</RollingText>
      </p>
      <p className="text-label-sm">
        <RollingText isStaggered>{`Ready in ${ready}`}</RollingText>
      </p>
      <div className={styles.plan}>
        <Image src={plan} alt="" priority={priority} />
      </div>
      <p className="text-label-sm">
        <RollingText isStaggered>
          {`No. ${id} · Block ${block} · ${formatFloor(floor)}`}
        </RollingText>
      </p>
      <h2 className={styles.title}>
        <RollingText isStaggered>{`${bedrooms} bed / ${formatArea(area)}`}</RollingText>
      </h2>
      <p className={cx(styles.outdoor, 'text-label-sm')}>
        <RollingText isStaggered>
          {`+ ${formatArea(outdoorArea)} ${getOutdoorName(floor)}`}
        </RollingText>
      </p>
    </a>
  );
}
