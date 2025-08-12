import { screen } from '@testing-library/react';
import { EstablishmentsTableRow } from '../EstablishmentsTableRow';
import { renderWithProviders } from '../../tests/testUtils';

function renderRow(establishment?: { [key: string]: string } | null) {
  return renderWithProviders(
    <table>
      <tbody>
        <EstablishmentsTableRow establishment={establishment as any} />
      </tbody>
    </table>
  );
}

describe('EstablishmentsTableRow', () => {
  it('renders business link with correct href and rating value', () => {
    const establishment = {
      id: '123',
      name: 'Acme Cafe',
      rating: '5',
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
    expect(link).toHaveAttribute('href', expect.stringContaining('/establishments/null'));

    const cells = screen.getAllByRole('cell');
    expect(cells).toHaveLength(3);
    expect(cells[1].textContent).toBe('');
  });
});
