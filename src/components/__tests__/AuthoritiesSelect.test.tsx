import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthoritiesSelect } from '../AuthoritiesSelect';

import { getAuthorities } from '../../api/ratingsAPI';

jest.mock('../../api/ratingsAPI', () => ({
  __esModule: true,
  getAuthorities: jest.fn(),
}));

const mockAuthoritiesPayload = {
  authorities: [
    { LocalAuthorityId: '1', Name: 'Alpha Council' },
    { LocalAuthorityId: '2', Name: 'Beta Borough' },
  ],
};

describe('AuthoritiesSelect', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders default option and then fetched authorities', async () => {
    (getAuthorities as jest.Mock).mockResolvedValueOnce(mockAuthoritiesPayload);

    const onChange = jest.fn();
    render(<AuthoritiesSelect authorityId={undefined} onChange={onChange} />);

    const select = screen.getByRole('combobox');
    expect(screen.getByRole('option', { name: 'Authorities' })).toBeInTheDocument();

    await waitFor(() => expect(select).toBeDisabled());

    expect(await screen.findByRole('option', { name: 'Alpha Council' })).toBeInTheDocument();
    expect(await screen.findByRole('option', { name: 'Beta Borough' })).toBeInTheDocument();
    await waitFor(() => expect(select).not.toBeDisabled());

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(3);
  });

  it('calls onChange with the event when user selects an authority', async () => {
    (getAuthorities as jest.Mock).mockResolvedValueOnce(mockAuthoritiesPayload);

    const user = userEvent.setup();
    const onChange = jest.fn();

    render(<AuthoritiesSelect authorityId={undefined} onChange={onChange} />);

    await screen.findByRole('option', { name: 'Alpha Council' });

    const select = screen.getByRole('combobox');
    await user.selectOptions(select, '2');

    expect(onChange).toHaveBeenCalledTimes(1);
    const eventArg = onChange.mock.calls[0][0] as React.ChangeEvent<HTMLSelectElement>;
    expect(eventArg.target.value).toBe('2');
  });

  it('shows error message if fetching authorities fails', async () => {
    (getAuthorities as jest.Mock).mockRejectedValueOnce({ message: 'Network error' });

    render(<AuthoritiesSelect authorityId={undefined} onChange={() => {}} />);

    expect(await screen.findByText(/Error: Network error/i)).toBeInTheDocument();
  });

  it('stays disabled while the request is pending', async () => {
    (getAuthorities as jest.Mock).mockImplementationOnce(
      () => new Promise(() => {})
    );

    render(<AuthoritiesSelect authorityId={undefined} onChange={() => {}} />);

    const select = screen.getByRole('combobox');
    await waitFor(() => expect(select).toBeDisabled());
  });
});
