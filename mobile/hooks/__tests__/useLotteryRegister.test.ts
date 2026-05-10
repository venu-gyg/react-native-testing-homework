import { renderHook, act } from '@testing-library/react-native';
import useLotteryRegister from '../useLotteryRegister';
import * as LotteryService from '../../services/lottery';

jest.mock('../../services/lottery');

const mockStoreData = jest.fn();
jest.mock('../useAsyncStorage', () => ({
  __esModule: true,
  default: () => ({
    storedData: [],
    storeData: mockStoreData,
    getStoredData: jest.fn(),
  }),
}));

describe('useLotteryRegister', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('starts with initial state', () => {
    const { result } = renderHook(() => useLotteryRegister());
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
  });

  it('registers to lotteries successfully', async () => {
    (LotteryService.registerToLottery as jest.Mock).mockResolvedValue(undefined);

    const { result } = renderHook(() => useLotteryRegister());

    await act(async () => {
      await result.current.registerToLotteries({
        name: 'John',
        lotteries: ['1', '2'],
      });
    });

    expect(LotteryService.registerToLottery).toHaveBeenCalledTimes(2);
    expect(LotteryService.registerToLottery).toHaveBeenCalledWith({
      name: 'John',
      lotteryId: '1',
    });
    expect(LotteryService.registerToLottery).toHaveBeenCalledWith({
      name: 'John',
      lotteryId: '2',
    });
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
  });

  it('sets error on failure', async () => {
    (LotteryService.registerToLottery as jest.Mock).mockRejectedValue(
      new Error('Registration failed'),
    );

    const { result } = renderHook(() => useLotteryRegister());

    await act(async () => {
      try {
        await result.current.registerToLotteries({
          name: 'John',
          lotteries: ['1'],
        });
      } catch (e) {
        // Expected: hook re-throws
      }
    });

    expect(result.current.error).toBe('Registration failed');
    expect(result.current.loading).toBe(false);
  });
});
