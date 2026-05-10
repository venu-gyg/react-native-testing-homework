import { createNewLottery, getLottieries, registerToLottery } from '../lottery';

global.fetch = jest.fn();

describe('LotteryService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getLottieries', () => {
    it('fetches lotteries from the API', async () => {
      const mockData = [
        { id: '1', name: 'Lottery 1', prize: 'Car', type: 'simple', status: 'running' },
      ];
      (fetch as jest.Mock).mockResolvedValue({
        json: () => Promise.resolve(mockData),
      });

      const result = await getLottieries();

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/lotteries'));
      expect(result).toEqual(mockData);
    });

    it('throws on network error', async () => {
      (fetch as jest.Mock).mockRejectedValue(new Error('Network error'));

      await expect(getLottieries()).rejects.toThrow('Network error');
    });
  });

  describe('createNewLottery', () => {
    it('sends POST request with lottery data', async () => {
      const newLottery = { id: '2', name: 'Test', prize: 'Gold', type: 'simple', status: 'running' };
      (fetch as jest.Mock).mockResolvedValue({
        json: () => Promise.resolve(newLottery),
      });

      const result = await createNewLottery({ name: 'Test', prize: 'Gold' });

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/lotteries'),
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'simple', name: 'Test', prize: 'Gold' }),
        }),
      );
      expect(result).toEqual(newLottery);
    });
  });

  describe('registerToLottery', () => {
    it('sends POST request with registration data', async () => {
      (fetch as jest.Mock).mockResolvedValue({ ok: true });

      await registerToLottery({ name: 'John', lotteryId: '1' });

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/register'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ name: 'John', lotteryId: '1' }),
        }),
      );
    });

    it('throws on non-ok response', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: false,
        statusText: 'Bad Request',
      });

      await expect(
        registerToLottery({ name: 'John', lotteryId: '1' }),
      ).rejects.toThrow('Bad Request');
    });
  });
});
