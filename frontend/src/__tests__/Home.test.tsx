import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Home from '@/pages/index';
import apiClient from '@/api/client';

jest.mock('@/api/client', () => ({
  __esModule: true,
  default: { get: jest.fn() },
}));

jest.mock('next/link', () => {
  return ({ children, href, ...rest }: any) => <a href={href} {...rest}>{children}</a>;
});

const mockExercises = [
  { id: 1, name: 'Squat', description: 'Leg exercise', muscle_group: 'Legs', difficulty: 'Beginner', instructions: 'Do it', created_at: '2024-01-01' },
  { id: 2, name: 'Bench Press', description: 'Chest exercise', muscle_group: 'Chest', difficulty: 'Beginner', instructions: 'Press', created_at: '2024-01-01' },
];
const mockGroups = [{ id: 1, name: 'Legs' }, { id: 2, name: 'Chest' }];

describe('Home Page', () => {
  beforeEach(() => {
    (apiClient.get as jest.Mock).mockImplementation((url: string) => {
      if (url.includes('muscle-groups')) return Promise.resolve({ data: mockGroups });
      return Promise.resolve({ data: mockExercises });
    });
  });

  it('renders greeting and stats', async () => {
    render(<Home />);
    expect(screen.getByText(/Welcome to Flexora/)).toBeInTheDocument();
    expect(screen.getByText('STREAK')).toBeInTheDocument();
  });

  it('loads and displays exercises', async () => {
    render(<Home />);
    await waitFor(() => expect(screen.getByText('Squat')).toBeInTheDocument());
    expect(screen.getByText('Bench Press')).toBeInTheDocument();
  });

  it('opens and closes modal', async () => {
    render(<Home />);
    fireEvent.click(screen.getByText(/Start Today/));
    expect(screen.getByText('Ready to lift?')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Later'));
    expect(screen.queryByText('Ready to lift?')).not.toBeInTheDocument();
  });

  it('filters by muscle group', async () => {
    render(<Home />);
    await waitFor(() => expect(screen.getByText('Squat')).toBeInTheDocument());
    fireEvent.click(screen.getByText('Legs'));
    // After filter, only Legs exercises in today's plan
    expect(screen.getByText('Squat')).toBeInTheDocument();
  });

  it('handles API error gracefully', async () => {
    (apiClient.get as jest.Mock).mockRejectedValue(new Error('fail'));
    render(<Home />);
    await waitFor(() => expect(screen.getByText(/Welcome to Flexora/)).toBeInTheDocument());
  });
});