import { render, screen, fireEvent } from '@testing-library/react';
import { EstablishmentsTableNavigation } from '../EstablishmentsTableNavigation';

describe('EstablishmentsTableNavigation', () => {
  it('calls onPreviousPage and onNextPage when buttons are clicked', () => {
    const onPreviousPage = jest.fn();
    const onNextPage = jest.fn();

    render(
      <EstablishmentsTableNavigation
        pageNum={2}
        pageCount={5}
        onPreviousPage={onPreviousPage}
        onNextPage={onNextPage}
        isLoading={false}
      />
    );

    const prevButton = screen.getByRole('button', { name: '-' });
    const nextButton = screen.getByRole('button', { name: '+' });

    // Click both buttons
    fireEvent.click(prevButton);
    fireEvent.click(nextButton);

    expect(onPreviousPage).toHaveBeenCalledTimes(1);
    expect(onNextPage).toHaveBeenCalledTimes(1);
  });

  it('disables previous button on first page', () => {
    render(
      <EstablishmentsTableNavigation
        pageNum={1}
        pageCount={5}
        onPreviousPage={jest.fn()}
        onNextPage={jest.fn()}
        isLoading={false}
      />
    );

    const prevButton = screen.getByRole('button', { name: '-' });
    expect(prevButton).toBeDisabled();
  });

  it('disables next button on last page', () => {
    render(
      <EstablishmentsTableNavigation
        pageNum={5}
        pageCount={5}
        onPreviousPage={jest.fn()}
        onNextPage={jest.fn()}
        isLoading={false}
      />
    );

    const nextButton = screen.getByRole('button', { name: '+' });
    expect(nextButton).toBeDisabled();
  });

  it('disables both buttons when loading', () => {
    render(
      <EstablishmentsTableNavigation
        pageNum={3}
        pageCount={5}
        onPreviousPage={jest.fn()}
        onNextPage={jest.fn()}
        isLoading={true}
      />
    );

    const prevButton = screen.getByRole('button', { name: '-' });
    const nextButton = screen.getByRole('button', { name: '+' });

    expect(prevButton).toBeDisabled();
    expect(nextButton).toBeDisabled();
  });
});
