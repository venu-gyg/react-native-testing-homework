import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Search from '../SearchInput';

describe('SearchInput', () => {
  it('renders the text input with placeholder', () => {
    const { getByPlaceholderText } = render(
      <Search value="" onSearch={jest.fn()} />,
    );
    expect(getByPlaceholderText('Filter lotteries')).toBeTruthy();
  });

  it('displays the current value', () => {
    const { getByDisplayValue } = render(
      <Search value="test" onSearch={jest.fn()} />,
    );
    expect(getByDisplayValue('test')).toBeTruthy();
  });

  it('calls onSearch when text changes', () => {
    const onSearch = jest.fn();
    const { getByPlaceholderText } = render(
      <Search value="" onSearch={onSearch} />,
    );
    fireEvent.changeText(getByPlaceholderText('Filter lotteries'), 'hello');
    expect(onSearch).toHaveBeenCalledWith('hello');
  });

  it('has the correct accessibility label', () => {
    const { getByLabelText } = render(
      <Search value="" onSearch={jest.fn()} />,
    );
    expect(getByLabelText('Text input field')).toBeTruthy();
  });
});
