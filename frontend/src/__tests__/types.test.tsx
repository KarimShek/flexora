import type { Exercise, MuscleGroup } from '@/types';

describe('types', () => {
  it('Exercise shape compiles', () => {
    const e: Exercise = { id: 1, name: 'a', description: 'b', muscle_group: 'c', difficulty: 'd', instructions: 'e', created_at: '2024-01-01' };
    expect(e.id).toBe(1);
  });
  it('MuscleGroup shape compiles', () => {
    const m: MuscleGroup = { id: 1, name: 'Chest' };
    expect(m.name).toBe('Chest');
  });
});