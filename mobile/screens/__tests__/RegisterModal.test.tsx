import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import RegisterModal from '../RegisterModal';

const mockGoBack = jest.fn();
const mockRegisterToLotteries = jest.fn().mockResolvedValue([]);

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({ goBack: mockGoBack }),
    useRoute: () => ({ params: { selectedLotteries: ['1', '2'] } }),
  };
});

jest.mock('../../hooks/useLotteryRegister', () => () => ({
  loading: false,
  error: null,
  registerToLotteries: mockRegisterToLotteries,
}));

function renderWithNavigation(component: React.ReactElement) {
  return render(
    <NavigationContainer>{component}</NavigationContainer>,
  );
}

describe('RegisterModal - Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the title', () => {
    const { getByText } = renderWithNavigation(<RegisterModal />);
    expect(getByText('Register to lotteries')).toBeTruthy();
  });

  it('renders name input field', () => {
    const { getByPlaceholderText } = renderWithNavigation(<RegisterModal />);
    expect(getByPlaceholderText('Enter your name')).toBeTruthy();
  });

  it('renders Register button', () => {
    const { getByText } = renderWithNavigation(<RegisterModal />);
    expect(getByText('Register')).toBeTruthy();
  });

  it('calls registerToLotteries with name and selected lotteries on submit', async () => {
    const { getByPlaceholderText, getByText } = renderWithNavigation(
      <RegisterModal />,
    );

    fireEvent.changeText(getByPlaceholderText('Enter your name'), 'John Doe');

    await waitFor(() => {
      fireEvent.press(getByText('Register'));
    });

    await waitFor(() => {
      expect(mockRegisterToLotteries).toHaveBeenCalledWith({
        name: 'John Doe',
        lotteries: ['1', '2'],
      });
    });
  });

  it('navigates back after successful registration', async () => {
    const { getByPlaceholderText, getByText } = renderWithNavigation(
      <RegisterModal />,
    );

    fireEvent.changeText(getByPlaceholderText('Enter your name'), 'John Doe');

    await waitFor(() => {
      fireEvent.press(getByText('Register'));
    });

    await waitFor(() => {
      expect(mockGoBack).toHaveBeenCalled();
    });
  });
});
