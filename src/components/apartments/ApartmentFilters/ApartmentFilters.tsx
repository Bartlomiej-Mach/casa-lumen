import Select from '~/components/ui/Select/Select';
import RollingText from '~/components/ui/RollingText/RollingText';
import {
  isChanged,
  noFilters,
  type Filters,
  type getOptions,
} from '../ApartmentList/ApartmentList.filters';
import styles from './ApartmentFilters.module.scss';

interface Props {
  filters: Filters;
  options: ReturnType<typeof getOptions>;
  onChange: (filters: Filters) => void;
}

export default function ApartmentFilters({ filters, options, onChange }: Props) {
  return (
    <div className={styles.filters} role="group" aria-label="Filter and sort apartments">
      <div>
        <Select
          label="Typology"
          options={options.type}
          value={filters.type}
          onChange={(type) => onChange({ ...filters, type })}
        />
      </div>
      <div>
        <Select
          label="Bedrooms"
          options={options.bedrooms}
          value={filters.bedrooms}
          onChange={(bedrooms) => onChange({ ...filters, bedrooms })}
        />
      </div>
      <div className={styles.end}>
        <Select
          label="Sort by"
          options={options.sort}
          value={filters.sort}
          onChange={(sort) => onChange({ ...filters, sort })}
        />
        <button
          type="button"
          className={styles.reset}
          disabled={!isChanged(filters)}
          onClick={() => onChange(noFilters)}
        >
          <RollingText>Reset</RollingText>
        </button>
      </div>
    </div>
  );
}
