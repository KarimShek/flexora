import { Exercise } from '@/types';
import styles from './ExerciseGrid.module.css';

const DIFFICULTY_COLORS: Record<string, string> = {
  Beginner: '#84cc16',
  Intermediate: '#f59e0b',
  Advanced: '#ef4444',
};

interface Props { exercises: Exercise[]; }

export default function ExerciseGrid({ exercises }: Props) {
  return (
    <div className={styles.grid}>
      {exercises.map(ex => (
        <div key={ex.id} className={styles.card}>
          {ex.image_url && (
            <div className={styles.imgWrap}>
              <img src={ex.image_url} alt={ex.name} className={styles.img} />
            </div>
          )}
          <div className={styles.body}>
            <div className={styles.tags}>
              <span className={styles.muscleTag}>{ex.muscle_group}</span>
              <span className={styles.diffTag} style={{ color: DIFFICULTY_COLORS[ex.difficulty] || '#71717a' }}>
                {ex.difficulty}
              </span>
            </div>
            <h3 className={styles.name}>{ex.name}</h3>
            <p className={styles.desc}>{ex.description}</p>
            {ex.equipment && <p className={styles.equip}>🏋️ {ex.equipment}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}