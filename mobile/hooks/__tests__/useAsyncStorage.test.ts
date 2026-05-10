import { renderHook, act, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useAsyncStorage from '../useAsyncStorage';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

describe('useAsyncStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('loads stored data on mount', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify(['lottery-1', 'lottery-2']),
    );

    const { result } = renderHook(() => useAsyncStorage());

    await waitFor(() => {
      expect(result.current.storedData).toEqual(['lottery-1', 'lottery-2']);
    });
  });

  it('returns null when no data is stored', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

    const { result } = renderHook(() => useAsyncStorage());

    await waitFor(() => {
      expect(result.current.storedData).toBeNull();
    });
  });

  it('stores new data by appending to existing', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify(['existing-1']),
    );
    (AsyncStorage.setItem as jest.Mock).mockResolvedValue(undefined);

    const { result } = renderHook(() => useAsyncStorage());

    await act(async () => {
      await result.current.storeData(['new-1', 'new-2']);
    });

    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      '@selectedLotteries',
      JSON.stringify(['existing-1', 'new-1', 'new-2']),
    );
  });
});
