import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import Form from '../Form';

jest.mock('../../hooks/useNewLottery', () => ({
  useNewLottery: () => ({
    error: null,
    loading: false,
    createNewLottery: jest.fn().mockResolvedValue({}),
  }),
}));

describe('Form', () => {
  const defaultProps = {
    onSubmit: jest.fn(),
    onNavigateBack: jest.fn(),
  };

  it('renders the title', () => {
    const { getByText } = render(<Form {...defaultProps} />);
    expect(getByText('Add new lottery')).toBeTruthy();
  });

  it('renders name and prize input fields', () => {
    const { getByPlaceholderText } = render(<Form {...defaultProps} />);
    expect(getByPlaceholderText('Lottery Name')).toBeTruthy();
    expect(getByPlaceholderText('Lottery Prize')).toBeTruthy();
  });

  it('renders the ADD button', () => {
    const { getByText } = render(<Form {...defaultProps} />);
    expect(getByText('ADD')).toBeTruthy();
  });

  it('disables submit button when form is invalid', async () => {
    const { getByRole } = render(<Form {...defaultProps} />);
    const button = getByRole('button');
    await waitFor(() => {
      expect(button.props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true }),
      );
    });
  });

  it('enables submit button when form is valid', async () => {
    const { getByPlaceholderText, getByRole } = render(
      <Form {...defaultProps} />,
    );

    fireEvent.changeText(getByPlaceholderText('Lottery Name'), 'Test Lottery');
    fireEvent.changeText(getByPlaceholderText('Lottery Prize'), 'Big Prize');

    await waitFor(() => {
      const button = getByRole('button');
      expect(button.props.accessibilityState?.disabled).toBeFalsy();
    });
  });

  it('shows validation errors when fields are too short', async () => {
    const { getByPlaceholderText, findByText } = render(
      <Form {...defaultProps} />,
    );

    const nameInput = getByPlaceholderText('Lottery Name');
    fireEvent.changeText(nameInput, 'ab');
    fireEvent(nameInput, 'onBlur', {
      persist: () => {},
      target: { name: 'name' },
    });

    await findByText(/must be at least 4/i);
  });
});
