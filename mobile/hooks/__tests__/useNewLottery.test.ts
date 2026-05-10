import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useNewLottery } from '../useNewLottery';
import * as LotteryService from '../../services/lottery';

jest.mock('../../services/lottery');

describe('useNewLottery', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('starts with initial state', () => {
    const { result } = renderHook(() => useNewLottery());

    expect(result.current.data).toBeUndefined();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
  });

  it('creates a new lottery successfully', async () => {
    const newLottery = {
      id: '3',
      name: 'New Lottery',
      prize: 'Gold',
      type: 'simple',
      status: 'running' as const,
    };
    (LotteryService.createNewLottery as jest.Mock).mockResolvedValue(newLottery);

    const { result } = renderHook(() => useNewLottery());

    await act(async () => {
      await result.current.createNewLottery({ name: 'New Lottery', prize: 'Gold' });
    });

    expect(result.current.data).toEqual(newLottery);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
  });

  it('sets error on failure', async () => {
    (LotteryService.createNewLottery as jest.Mock).mockRejectedValue(
      new Error('Server error'),
    );

    const { result } = renderHook(() => useNewLottery());

    await act(async () => {
      try {
        await result.current.createNewLottery({ name: 'Test', prize: 'Prize' });
      } catch (e) {
        // Expected: hook re-throws the error
      }
    });

    expect(result.current.error).toBe('Server error');
    expect(result.current.loading).toBe(false);
  });
});
