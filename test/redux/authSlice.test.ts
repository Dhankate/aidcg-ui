import authReducer, { setAuth, logout } from '../../src/redux/slices/authSlice';

describe('authSlice', () => {
  const initialState = { user: null, role: 'VIEWER' };

  it('sets user and role on setAuth', () => {
    const action = setAuth({ user: { id: 1, name: 'Alice' }, role: 'ADMIN' });
    const state = authReducer(initialState, action);
    expect(state.user?.name).toBe('Alice');
    expect(state.role).toBe('ADMIN');
  });

  it('resets state on logout', () => {
    const loggedInState = { user: { id: 1, name: 'Alice' }, role: 'ADMIN' };
    const state = authReducer(loggedInState, logout());
    expect(state.user).toBeNull();
    expect(state.role).toBe('VIEWER');
  });
});
