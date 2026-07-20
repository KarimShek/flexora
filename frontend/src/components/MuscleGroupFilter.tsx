import { MuscleGroup } from '@/types';
import styles from '@/styles/Home.module.css';

interface Props {
  muscleGroups: MuscleGroup[];
  selected: string;
  onSelect: (name: string) => void;
}

export default function MuscleGroupFilter({ muscleGroups, selected, onSelect }: Props) {
  return (
    <div className={styles.card}>
      <h2 className={styles.cardTitle}>Muscle Groups</h2>
      <div className={styles.filterChips}>
        <button
          className={`${styles.chip} ${!selected ? styles.chipActive : ''}`}
          onClick={() => onSelect('')}
        >All</button>
        {muscleGroups.map(mg => (
          <button
            key={mg.id}
            className={`${styles.chip} ${selected === mg.name ? styles.chipActive : ''}`}
            onClick={() => onSelect(mg.name)}
          >{mg.name}</button>
        ))}
      </div>
    </div>
  );
}