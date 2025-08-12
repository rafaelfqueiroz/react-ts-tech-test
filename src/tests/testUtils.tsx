import { MemoryRouter } from 'react-router-dom';
import { render } from '@testing-library/react';
import React from 'react';
import { FavouritesProvider } from '../context/FavouritesContext';

export function renderWithProviders(ui: React.ReactElement, { initialEntries = ['/'] } = {}) {
  return render(
    <FavouritesProvider>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </FavouritesProvider>
  );
}
