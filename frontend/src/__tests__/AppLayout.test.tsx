import React from 'react';
import { render, screen } from '@testing-library/react';
import AppLayout from '@/components/layout/AppLayout';

jest.mock('next/router', () => ({
  useRouter: () => ({ pathname: '/' }),
}));

describe('AppLayout', () => {
  it('renders brand name and nav items', () => {
    render(<AppLayout><div>child</div></AppLayout>);
    expect(screen.getByText('Flexora')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Exercise Library')).toBeInTheDocument();
    expect(screen.getByText('child')).toBeInTheDocument();
  });
});