import { useSelector } from 'react-redux';
import { RootState } from '@core/redux/store';
import { Role } from '@shared/constants/roles';

export const useAuth = () => {
  const { user, role } = useSelector((state: RootState) => state.auth);
  return { user, role: role as Role };
};
