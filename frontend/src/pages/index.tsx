import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiPlay, FiArrowRight, FiTarget, FiDroplet, FiMoon, FiRepeat, FiCheck, FiAward, FiBookOpen, FiActivity, FiClock, FiZap } from 'react-icons/fi';
import apiClient from '@/api/client';
import { Exercise, MuscleGroup } from '@/types';
import HeroBanner from '@/components/HeroBanner';
import MuscleGroupFilter from '@/components/MuscleGroupFilter';
import FeaturedExercises from '@/components/FeaturedExercises';
import styles from '@/styles/Home.module.css';

export default function Home() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [muscleGroups, setMuscleGroups] = useState<MuscleGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    Promise.all([
      apiClient.get('/api/exercises').then(r => r.data),
      apiClient.get('/api/muscle-groups').then(r => r.data),
    ]).then(([ex, mg]) => {
      setExercises(Array.isArray(ex) ? ex : []);
      setMuscleGroups(Array.isArray(mg) ? mg : []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = selectedGroup
    ? exercises.filter(e => e.muscle_group.toLowerCase() === selectedGroup.toLowerCase())
    : exercises;

  const featured = filtered.slice(0, 4);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className={styles.page}>
      {/* Top bar */}
      <div className={styles.topBar}>
        <div>
          <h1 className={styles.greeting}>Welcome to Flexora 👋</h1>
          <p className={styles.subtitle}>Your beginner-friendly gym guide. Let&apos;s build the habit.</p>
        </div>
        <button className={styles.ctaBtn} onClick={() => setModalOpen(true)}>
          <FiPlay size={16} /> Start Today&apos;s Workout
        </button>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {[
          { icon: <FiZap size={16} />, label: 'STREAK', value: '5', unit: 'days' },
          { icon: <FiCheck size={16} />, label: 'WORKOUTS', value: '12', unit: 'done' },
          { icon: <FiClock size={16} />, label: 'TIME', value: '6.5', unit: 'hrs' },
          { icon: <FiAward size={16} />, label: 'BADGES', value: '3', unit: 'earned' },
        ].map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statLabel}>{s.icon} {s.label}</div>
            <p className={styles.statValue}>{s.value} <span className={styles.statUnit}>{s.unit}</span></p>
          </div>
        ))}
      </div>

      <div className={styles.mainGrid}>
        {/* Left column */}
        <div className={styles.leftCol}>
          <HeroBanner exercises={featured} loading={loading} />

          {/* Beginner Tips */}
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Beginner Tips</h2>
            <div className={styles.tipsGrid}>
              {[
                { icon: <FiTarget size={18} />, title: 'Form first.', text: 'Lighter weight, clean reps beats heavy & sloppy.' },
                { icon: <FiDroplet size={18} />, title: 'Stay hydrated.', text: 'Sip water between every set.' },
                { icon: <FiMoon size={18} />, title: 'Rest matters.', text: 'Muscles grow on your off days.' },
                { icon: <FiRepeat size={18} />, title: 'Consistency.', text: '3 days a week beats 1 hard week.' },
              ].map(t => (
                <div key={t.title} className={styles.tipItem}>
                  <span className={styles.tipIcon}>{t.icon}</span>
                  <p className={styles.tipText}><b>{t.title}</b> {t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className={styles.rightCol}>
          {/* Muscle group filter */}
          <MuscleGroupFilter
            muscleGroups={muscleGroups}
            selected={selectedGroup}
            onSelect={setSelectedGroup}
          />

          {/* CTA card */}
          <div className={styles.ctaCard}>
            <FiBookOpen size={28} />
            <h2 className={styles.ctaCardTitle}>New to the gym?</h2>
            <p className={styles.ctaCardText}>Learn each machine and movement in our exercise library.</p>
            <Link href="/exercises" className={styles.ctaCardBtn}>
              Browse library <FiArrowRight size={16} />
            </Link>
          </div>

          {/* Week tracker */}
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>This Week</h2>
            <div className={styles.weekRow}>
              {['M','T','W','T','F','S','S'].map((d, i) => (
                <div key={i} className={styles.weekDay}>
                  <span className={`${styles.weekLabel} ${i === 4 ? styles.weekLabelActive : ''}`}>{d}</span>
                  <div className={`${styles.weekDot} ${[0,2].includes(i) ? styles.weekDone : i === 4 ? styles.weekToday : ''}`}>
                    {[0,2].includes(i) && <FiCheck size={14} />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Featured exercises */}
      <FeaturedExercises exercises={filtered} loading={loading} />

      <footer className={styles.footer}>
        <span>© 2024 Flexora. Train smart, start slow.</span>
        <span>Made for beginners 💪</span>
      </footer>

      {/* Modal */}
      {modalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.backdrop} onClick={() => setModalOpen(false)} />
          <div className={styles.modal}>
            <div className={styles.modalIcon}><FiPlay size={24} /></div>
            <h3 className={styles.modalTitle}>Ready to lift?</h3>
            <p className={styles.modalText}>Full Body A · 4 exercises · ~45 min. Warm up for 5 minutes first!</p>
            <div className={styles.modalActions}>
              <button className={styles.modalSecondary} onClick={() => setModalOpen(false)}>Later</button>
              <Link href="/exercises" className={styles.modalPrimary}>Let&apos;s go</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}