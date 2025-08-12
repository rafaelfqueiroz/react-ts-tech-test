import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { EstablishmentDetailPage } from '../EstablishmentDetailPage';
import type { EstablishmentType } from '../../api/ratingsAPI';

import { getEstablishmentDetail } from '../../api/ratingsAPI';

// ESM-safe mock of the API module
jest.mock('../../api/ratingsAPI', () => ({
  __esModule: true,
  getEstablishmentDetail: jest.fn(),
}));

const renderWithRoute = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/establishments/:id" element={<EstablishmentDetailPage />} />
        <Route path="/" element={<div>Home</div>} />
      </Routes>
    </MemoryRouter>
  );

describe('EstablishmentDetailPage snapshots', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('matches snapshot after successful load', async () => {
    const mock: EstablishmentType = {
      FHRSID: 42,
      AddressLine1: '10 Downing St',
      AddressLine2: '',
      AddressLine3: 'Westminster',
      AddressLine4: 'London',
      RatingValue: '5',
      RatingDate: new Date('2023-08-12T18:54:03.333Z'),
      BusinessName: 'Sample Cafe',
    };

    (getEstablishmentDetail as jest.Mock).mockResolvedValueOnce(mock);

    const { asFragment } = renderWithRoute('/establishments/42');

    // Wait for the loaded state (any stable element in the final UI)
    await screen.findByText(/Establishment Details/i);
    await screen.findByText('Sample Cafe');
    await screen.findByText('5');
    await screen.findByText('10 Downing St, Westminster, London');
    await screen.findByText('12/08/23'); // en-GB dd/mm/yy

    expect(asFragment()).toMatchSnapshot();
  });

  it('matches snapshot on error', async () => {
    (getEstablishmentDetail as jest.Mock).mockRejectedValueOnce({ message: 'Network error' });

    const { asFragment } = renderWithRoute('/establishments/99');

    // Error UI renders the message
    await screen.findByText('Network error');

    expect(asFragment()).toMatchSnapshot();
  });
});
