import { Exercise } from '@/types';
import { FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';
import styles from '@/styles/Home.module.css';

interface Props {
  exercises: Exercise[];
  loading: boolean;
}

export default function HeroBanner({ exercises, loading }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.todayHeader}>
        <h2 className={styles.cardTitle}>Today · Full Body A</h2>
        <span className={styles.timeBadge}>~45 min</span>
      </div>
      <div className={styles.exerciseList}>
        {loading ? (
          <p className={styles.loadingText}>Loading exercises…</p>
        ) : exercises.length === 0 ? (
          <p className={styles.loadingText}>No exercises found.</p>
        ) : (
          exercises.map(ex => (
            <div key={ex.id} className={styles.exerciseRow}>
              <div className={styles.exerciseIcon}>
                <FiArrowRight size={18} />
              </div>
              <div className={styles.exerciseInfo}>
                <p className={styles.exerciseName}>{ex.name}</p>
                <p className={styles.exerciseMeta}>3 sets × 10 reps</p>
              </div>
              <span className={styles.exerciseTag}>{ex.muscle_group}</span>
            </div>
          ))
        )}
      </div>
      <div className={styles.cardFooter}>
        <Link href="/exercises" className={styles.footerLink}>
          View full plan <FiArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}