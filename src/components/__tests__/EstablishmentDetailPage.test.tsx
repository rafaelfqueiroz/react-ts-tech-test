import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EstablishmentDetailPage } from '../EstablishmentDetailPage';
import * as api from '../../api/ratingsAPI';
import { EstablishmentType } from '../../api/ratingsAPI';

jest.mock('../../api/ratingsAPI', () => ({
  __esModule: true,
  getEstablishmentDetail: jest.fn(),
}));

const renderWithRoute = (initialPath: string) => {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/establishments/:id" element={<EstablishmentDetailPage />} />
      </Routes>
    </MemoryRouter>
  );
};

describe('EstablishmentDetailPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('loads by id from route, shows loading, then renders mapped details', async () => {
    const mockResult: EstablishmentType = {
      FHRSID: 42,
      AddressLine1: '10 Downing St',
      AddressLine2: '',
      AddressLine3: 'Westminster',
      AddressLine4: 'London',
      RatingValue: '5',
      RatingDate: new Date('2023-08-12T18:54:03.333Z'),
      BusinessName: 'Sample Cafe',
    };

    (api.getEstablishmentDetail as jest.Mock).mockResolvedValueOnce(mockResult);

    renderWithRoute('/establishments/42');

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    expect(await screen.findByText(/Name:/i)).toBeInTheDocument();
    expect(screen.getByText('Sample Cafe')).toBeInTheDocument();

    expect(screen.getByText(/Rating:/i)).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();

    expect(screen.getByText(/Date of Inspection:/i)).toBeInTheDocument();
    expect(screen.getByText('12/08/23')).toBeInTheDocument();

    expect(screen.getByText(/Address:/i)).toBeInTheDocument();
    expect(screen.getByText('10 Downing St, Westminster, London')).toBeInTheDocument();

    expect(api.getEstablishmentDetail).toHaveBeenCalledWith('42');
  });

  it('renders error message when API fails', async () => {
    (api.getEstablishmentDetail as jest.Mock).mockRejectedValueOnce({ message: 'Network error' });

    renderWithRoute('/establishments/99');

    expect(await screen.findByText('Network error')).toBeInTheDocument();
  });

  it('renders Back link to home', async () => {
    const mockResult: EstablishmentType = {
      FHRSID: 1,
      AddressLine1: 'A1',
      AddressLine2: 'A2',
      AddressLine3: '',
      AddressLine4: '',
      RatingValue: '3',
      RatingDate: new Date('2023-01-01T00:00:00.000Z'),
      BusinessName: 'BN',
    };

    (api.getEstablishmentDetail as jest.Mock).mockResolvedValueOnce(mockResult);

    renderWithRoute('/establishments/1');

    await screen.findByText(/Name:/i);

    const backLink = screen.getByRole('link', { name: /back/i });
    expect(backLink).toHaveAttribute('href', '/');

    const user = userEvent.setup();
    await user.click(backLink);
  });
});
