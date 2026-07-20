import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import ExerciseLibrary from '@/pages/exercises';
import apiClient from '@/api/client';

jest.mock('@/api/client', () => ({
  __esModule: true,
  default: { get: jest.fn() },
}));

const mockExercises = [
  { id: 1, name: 'Push Up', description: 'A basic push up', muscle_group: 'Chest', difficulty: 'Beginner', instructions: 'Do it', created_at: '2024-01-01' },
  { id: 2, name: 'Squat', description: 'Bodyweight squat', muscle_group: 'Legs', difficulty: 'Beginner', instructions: 'Squat down', created_at: '2024-01-01' },
];

beforeEach(() => {
  (apiClient.get as jest.Mock).mockImplementation((url: string) => {
    if (url === '/api/muscle-groups') return Promise.resolve({ data: [{ id: 1, name: 'Chest' }, { id: 2, name: 'Legs' }] });
    if (url === '/api/exercises') return Promise.resolve({ data: mockExercises });
    return Promise.resolve({ data: [] });
  });
});

test('renders exercise library title and exercises', async () => {
  render(<ExerciseLibrary />);
  expect(screen.getByText('Exercise Library')).toBeInTheDocument();
  await waitFor(() => expect(screen.getByText('Push Up')).toBeInTheDocument());
  expect(screen.getByText('Squat')).toBeInTheDocument();
});

test('search input filters exercises', async () => {
  render(<ExerciseLibrary />);
  await waitFor(() => expect(screen.getByText('Push Up')).toBeInTheDocument());
  const input = screen.getByPlaceholderText('Search exercises…');
  fireEvent.change(input, { target: { value: 'squat' } });
  await waitFor(() => expect(apiClient.get).toHaveBeenCalledWith('/api/exercises', { params: { search: 'squat' } }));
});

test('shows empty state when no exercises', async () => {
  (apiClient.get as jest.Mock).mockImplementation((url: string) => {
    if (url === '/api/exercises') return Promise.resolve({ data: [] });
    return Promise.resolve({ data: [] });
  });
  render(<ExerciseLibrary />);
  await waitFor(() => expect(screen.getByText('No exercises found')).toBeInTheDocument());
});