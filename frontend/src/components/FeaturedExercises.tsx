import { Exercise } from '@/types';
import { FiActivity } from 'react-icons/fi';
import styles from '@/styles/Home.module.css';

interface Props {
  exercises: Exercise[];
  loading: boolean;
}

export default function FeaturedExercises({ exercises, loading }: Props) {
  if (loading) return null;
  const items = exercises.slice(0, 6);
  if (items.length === 0) return null;

  return (
    <div className={styles.featuredSection}>
      <h2 className={styles.sectionTitle}>Featured Exercises</h2>
      <div className={styles.featuredGrid}>
        {items.map(ex => (
          <div key={ex.id} className={styles.featuredCard}>
            <div className={styles.featuredIconWrap}>
              <FiActivity size={20} />
            </div>
            <h3 className={styles.featuredName}>{ex.name}</h3>
            <p className={styles.featuredMeta}>{ex.muscle_group} · {ex.difficulty}</p>
            <p className={styles.featuredDesc}>{ex.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}