import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from './Pagination.module.css';

interface Props { page: number; totalPages: number; onPageChange: (p: number) => void; }

export default function Pagination({ page, totalPages, onPageChange }: Props) {
  return (
    <div className={styles.wrap}>
      <button className={styles.btn} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        <FiChevronLeft />
      </button>
      <span className={styles.label}>Page {page} of {totalPages}</span>
      <button className={styles.btn} disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        <FiChevronRight />
      </button>
    </div>
  );
}