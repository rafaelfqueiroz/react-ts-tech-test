import { render, screen } from '@testing-library/react';
import { EstablishmentsTable } from '../EstablishmentsTable';

// Mock the row component so we don't depend on router or its internals
jest.mock('../EstablishmentsTableRow', () => ({
  __esModule: true,
  EstablishmentsTableRow: ({ establishment }: any) => (
    <tr data-testid="est-row">
      <td>{establishment?.BusinessName ?? ''}</td>
      <td>{establishment?.RatingValue ?? ''}</td>
    </tr>
  ),
}));

describe('EstablishmentsTable', () => {
  it('renders headers', () => {
    render(<EstablishmentsTable establishments={[]} />);

    expect(screen.getByText(/Business Name/i)).toBeInTheDocument();
    expect(screen.getByText(/Rating Value/i)).toBeInTheDocument();
  });

  it('renders one row per establishment', () => {
    const establishments = [
      { FHRSID: '1', BusinessName: 'Acme Cafe', RatingValue: '5' },
      { FHRSID: '2', BusinessName: 'Beta Bistro', RatingValue: '4' },
      { FHRSID: '3', BusinessName: 'Gamma Grill', RatingValue: '3' },
    ] as any[];

    render(<EstablishmentsTable establishments={establishments} />);

    const rows = screen.getAllByTestId('est-row');
    expect(rows).toHaveLength(establishments.length);

    expect(screen.getByText('Acme Cafe')).toBeInTheDocument();
    expect(screen.getByText('Beta Bistro')).toBeInTheDocument();
    expect(screen.getByText('Gamma Grill')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('renders only headers when establishments is null/undefined', () => {
    const { rerender } = render(<EstablishmentsTable establishments={undefined} />);
    expect(screen.queryAllByTestId('est-row')).toHaveLength(0);

    rerender(<EstablishmentsTable establishments={null as any} />);
    expect(screen.queryAllByTestId('est-row')).toHaveLength(0);
  });
});
