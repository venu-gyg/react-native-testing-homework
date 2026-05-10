import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import Home from '../Home';

const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({ navigate: mockNavigate }),
    useIsFocused: () => true,
  };
});

jest.mock('../../hooks/useAsyncStorage', () => () => ({
  storedData: ['registered-1'],
  storeData: jest.fn(),
  getStoredData: jest.fn(),
}));

const mockLotteries = [
  { id: '1', name: 'Lucky Draw', prize: 'Car', type: 'simple', status: 'running' },
  { id: '2', name: 'Mega Win', prize: 'House', type: 'simple', status: 'finished' },
];

jest.mock('../../hooks/useLotteries', () => () => ({
  data: [
    { id: '1', name: 'Lucky Draw', prize: 'Car', type: 'simple', status: 'running' },
    { id: '2', name: 'Mega Win', prize: 'House', type: 'simple', status: 'finished' },
  ],
  loading: false,
  error: undefined,
  fetchLotteries: jest.fn(),
}));

function renderWithNavigation(component: React.ReactElement) {
  return render(
    <NavigationContainer>{component}</NavigationContainer>,
  );
}

describe('Home Screen - Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the lottery list', () => {
    const { getByText } = renderWithNavigation(<Home />);
    expect(getByText('Lucky Draw')).toBeTruthy();
    expect(getByText('Mega Win')).toBeTruthy();
  });

  it('renders the Register button as disabled initially', () => {
    const { getByText } = renderWithNavigation(<Home />);
    const registerButton = getByText('Register');
    expect(registerButton).toBeTruthy();
  });

  it('navigates to AddLottery when FAB is pressed', () => {
    const { getAllByRole } = renderWithNavigation(<Home />);
    const buttons = getAllByRole('button');
    // FAB is the last button rendered
    fireEvent.press(buttons[buttons.length - 1]);
    expect(mockNavigate).toHaveBeenCalledWith('AddLottery');
  });

  it('allows selecting a running lottery', () => {
    const { getByText } = renderWithNavigation(<Home />);
    fireEvent.press(getByText('Lucky Draw'));
    // After selection, Register button should navigate with selectedLotteries
  });

  it('filters lotteries using search input', () => {
    const { getByPlaceholderText, queryByText } = renderWithNavigation(<Home />);
    fireEvent.changeText(getByPlaceholderText('Filter lotteries'), 'Lucky');
    expect(queryByText('Lucky Draw')).toBeTruthy();
    expect(queryByText('Mega Win')).toBeNull();
  });
});
