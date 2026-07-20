import { FiSearch } from 'react-icons/fi';
import styles from './SearchBar.module.css';

interface Props { value: string; onChange: (v: string) => void; }

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className={styles.wrap}>
      <FiSearch className={styles.icon} />
      <input
        className={styles.input}
        type="text"
        placeholder="Search exercises…"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}