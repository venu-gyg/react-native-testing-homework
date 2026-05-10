import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import AddLottery from '../AddLottery';

const mockGoBack = jest.fn();
jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({ goBack: mockGoBack }),
  };
});

const mockCreateNewLottery = jest.fn().mockResolvedValue({});
jest.mock('../../hooks/useNewLottery', () => ({
  useNewLottery: () => ({
    error: null,
    loading: false,
    createNewLottery: mockCreateNewLottery,
  }),
}));

jest.mock('react-native-toast-notifications', () => ({
  useToast: () => ({ show: jest.fn() }),
}));

function renderWithNavigation(component: React.ReactElement) {
  return render(
    <NavigationContainer>{component}</NavigationContainer>,
  );
}

describe('AddLottery Screen - Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the form', () => {
    const { getByText, getByPlaceholderText } = renderWithNavigation(
      <AddLottery />,
    );
    expect(getByText('Add new lottery')).toBeTruthy();
    expect(getByPlaceholderText('Lottery Name')).toBeTruthy();
    expect(getByPlaceholderText('Lottery Prize')).toBeTruthy();
  });

  it('submits the form and navigates back', async () => {
    const { getByPlaceholderText, getByText } = renderWithNavigation(
      <AddLottery />,
    );

    fireEvent.changeText(
      getByPlaceholderText('Lottery Name'),
      'Super Lottery',
    );
    fireEvent.changeText(
      getByPlaceholderText('Lottery Prize'),
      'Diamond Ring',
    );

    await waitFor(() => {
      expect(getByText('ADD')).toBeTruthy();
    });

    fireEvent.press(getByText('ADD'));

    await waitFor(() => {
      expect(mockCreateNewLottery).toHaveBeenCalledWith({
        name: 'Super Lottery',
        prize: 'Diamond Ring',
      });
    });

    await waitFor(() => {
      expect(mockGoBack).toHaveBeenCalled();
    });
  });
});
