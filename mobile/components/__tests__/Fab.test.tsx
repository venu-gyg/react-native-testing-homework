import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import FAB from '../Fab';

describe('FAB', () => {
  it('renders a button', () => {
    const { getByRole } = render(<FAB onPress={jest.fn()} />);
    expect(getByRole('button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByRole } = render(<FAB onPress={onPress} />);
    fireEvent.press(getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
