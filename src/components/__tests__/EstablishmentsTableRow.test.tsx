import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { EstablishmentsTableRow } from '../EstablishmentsTableRow';

function renderRow(establishment?: { [key: string]: string } | null) {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <table>
        <tbody>
          <EstablishmentsTableRow establishment={establishment as any} />
        </tbody>
      </table>
    </MemoryRouter>
  );
}

describe('EstablishmentsTableRow', () => {
  it('renders business link with correct href and rating value', () => {
    const establishment = {
      FHRSID: '123',
      BusinessName: 'Acme Cafe',
      RatingValue: '5',
    };

    renderRow(establishment);

    const link = screen.getByRole('link', { name: 'Acme Cafe' });
    expect(link).toHaveAttribute('href', expect.stringContaining('/establishments/123'));
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByRole('row')).toHaveClass('establishment-row');
  });

  it('renders gracefully when establishment is undefined', () => {
    renderRow(undefined);

    const link = screen.getByRole('link');
    expect(link.textContent).toBe('');
    expect(link).toHaveAttribute('href', expect.stringContaining('/establishments/undefined'));

    const cells = screen.getAllByRole('cell');
    expect(cells).toHaveLength(2);
    expect(cells[1].textContent).toBe('');
  });
});
