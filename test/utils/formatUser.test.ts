import { formatUser } from '../../src/core/utils/formatUser';

describe('formatUser', () => {
  it('formats name and email correctly', () => {
    const result = formatUser({ name: 'Alice', email: 'alice@example.com' });
    expect(result).toBe('Alice <alice@example.com>');
  });
});
