import { useState, useEffect, useCallback } from 'react';
import apiClient from '@/api/client';
import { Exercise, MuscleGroup } from '@/types';
import SearchBar from '@/components/SearchBar';
import MuscleGroupFilter from '@/components/MuscleGroupFilter';
import DifficultyFilter from '@/components/DifficultyFilter';
import ExerciseGrid from '@/components/ExerciseGrid';
import Pagination from '@/components/Pagination';
import styles from '@/styles/exercises.module.css';

const PAGE_SIZE = 12;

export default function ExerciseLibrary() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [muscleGroups, setMuscleGroups] = useState<MuscleGroup[]>([]);
  const [search, setSearch] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchExercises = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (selectedMuscle) params.muscle_group = selectedMuscle;
      if (selectedDifficulty) params.difficulty = selectedDifficulty;
      const res = await apiClient.get('/api/exercises', { params });
      setExercises(res.data);
    } catch {
      setExercises([]);
    } finally {
      setLoading(false);
    }
  }, [search, selectedMuscle, selectedDifficulty]);

  useEffect(() => {
    apiClient.get('/api/muscle-groups').then(r => setMuscleGroups(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setPage(1);
    fetchExercises();
  }, [fetchExercises]);

  const totalPages = Math.max(1, Math.ceil(exercises.length / PAGE_SIZE));
  const paged = exercises.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Exercise Library</h1>
          <p className={styles.subtitle}>Browse {exercises.length} exercises for every muscle group.</p>
        </div>
      </div>

      <div className={styles.filters}>
        <SearchBar value={search} onChange={setSearch} />
        <div className={styles.filterGroup}>
          <MuscleGroupFilter groups={muscleGroups} value={selectedMuscle} onChange={setSelectedMuscle} />
          <DifficultyFilter value={selectedDifficulty} onChange={setSelectedDifficulty} />
        </div>
      </div>

      {loading ? (
        <p className={styles.loadingText}>Loading exercises…</p>
      ) : paged.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>No exercises found</p>
          <p className={styles.emptySubtitle}>Try adjusting your filters or search term.</p>
        </div>
      ) : (
        <>
          <ExerciseGrid exercises={paged} />
          {totalPages > 1 && <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />}
        </>
      )}
    </div>
  );
}