import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import LotteryList from '../LotteryList';
import { Lottery } from '../../types';

const mockLotteries: Lottery[] = [
  { id: '1', name: 'Lucky Draw', prize: 'Car', type: 'simple', status: 'running' },
  { id: '2', name: 'Mega Win', prize: 'House', type: 'simple', status: 'finished' },
  { id: '3', name: 'Daily Spin', prize: 'Phone', type: 'simple', status: 'running' },
];

describe('LotteryList', () => {
  const defaultProps = {
    lotteries: mockLotteries,
    loading: false,
    onPress: jest.fn(),
    selectedLotteries: [] as string[],
    registeredLotteries: [] as string[],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the Lotteries title', () => {
    const { getByText } = render(<LotteryList {...defaultProps} />);
    expect(getByText('Lotteries')).toBeTruthy();
  });

  it('renders all lottery items', () => {
    const { getByText } = render(<LotteryList {...defaultProps} />);
    expect(getByText('Lucky Draw')).toBeTruthy();
    expect(getByText('Mega Win')).toBeTruthy();
    expect(getByText('Daily Spin')).toBeTruthy();
  });

  it('renders lottery prizes', () => {
    const { getByText } = render(<LotteryList {...defaultProps} />);
    expect(getByText('Car')).toBeTruthy();
    expect(getByText('House')).toBeTruthy();
  });

  it('calls onPress when a lottery is pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <LotteryList {...defaultProps} onPress={onPress} />,
    );
    fireEvent.press(getByText('Lucky Draw'));
    expect(onPress).toHaveBeenCalledWith('1');
  });

  it('filters lotteries based on search input', () => {
    const { getByPlaceholderText, queryByText } = render(
      <LotteryList {...defaultProps} />,
    );
    fireEvent.changeText(getByPlaceholderText('Filter lotteries'), 'Lucky');
    expect(queryByText('Lucky Draw')).toBeTruthy();
    expect(queryByText('Mega Win')).toBeNull();
    expect(queryByText('Daily Spin')).toBeNull();
  });

  it('shows no results message when filter matches nothing', () => {
    const { getByPlaceholderText, getByText } = render(
      <LotteryList {...defaultProps} />,
    );
    fireEvent.changeText(getByPlaceholderText('Filter lotteries'), 'xyz');
    expect(getByText(/No search results for/)).toBeTruthy();
  });

  it('shows empty state when no lotteries exist', () => {
    const { getByText } = render(
      <LotteryList {...defaultProps} lotteries={[]} />,
    );
    expect(getByText('There are no lotteries currently')).toBeTruthy();
  });

  it('disables finished lottery items', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <LotteryList {...defaultProps} onPress={onPress} />,
    );
    fireEvent.press(getByText('Mega Win'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('disables registered lottery items', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <LotteryList {...defaultProps} onPress={onPress} registeredLotteries={['1']} />,
    );
    fireEvent.press(getByText('Lucky Draw'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
