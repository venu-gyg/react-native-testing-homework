import { renderHook, waitFor } from '@testing-library/react-native';
import useLotteries from '../useLotteries';
import * as LotteryService from '../../services/lottery';

jest.mock('../../services/lottery');

const mockLotteries = [
  { id: '1', name: 'Lottery 1', prize: 'Car', type: 'simple', status: 'running' as const },
  { id: '2', name: 'Lottery 2', prize: 'House', type: 'simple', status: 'finished' as const },
];

describe('useLotteries', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches lotteries on mount', async () => {
    (LotteryService.getLottieries as jest.Mock).mockResolvedValue(mockLotteries);

    const { result } = renderHook(() => useLotteries());

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual(mockLotteries);
    expect(result.current.error).toBeUndefined();
  });

  it('sets error on fetch failure', async () => {
    (LotteryService.getLottieries as jest.Mock).mockRejectedValue(
      new Error('Network error'),
    );

    const { result } = renderHook(() => useLotteries());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe('Network error');
    expect(result.current.data).toEqual([]);
  });

  it('can refetch lotteries', async () => {
    (LotteryService.getLottieries as jest.Mock).mockResolvedValue(mockLotteries);

    const { result } = renderHook(() => useLotteries());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    (LotteryService.getLottieries as jest.Mock).mockResolvedValue([]);
    result.current.fetchLotteries();

    await waitFor(() => {
      expect(result.current.data).toEqual([]);
    });
  });
});
