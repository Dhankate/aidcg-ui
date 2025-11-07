import { renderHook } from '@testing-library/react';
import { Provider } from 'react-redux';
import store from '../../src/redux/store';
import useAuth from '../../src/shared/hooks/useAuth';

const wrapper = ({ children }: any) => <Provider store={store}>{children}</Provider>;

describe('useAuth', () => {
  it('returns default auth state', () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    expect(result.current.user).toBeNull();
    expect(result.current.role).toBe('VIEWER');
  });
});
