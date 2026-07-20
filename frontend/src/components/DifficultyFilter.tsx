import styles from './FilterSelect.module.css';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

interface Props { value: string; onChange: (v: string) => void; }

export default function DifficultyFilter({ value, onChange }: Props) {
  return (
    <select className={styles.select} value={value} onChange={e => onChange(e.target.value)}>
      <option value="">All Levels</option>
      {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
    </select>
  );
}