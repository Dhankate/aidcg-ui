import React, { useEffect } from 'react';
import { fetchUsers } from '../../../core/redux/thunks/userThunks';
import UserCard from '../components/UserCard';
import { useAppDispatch, useAppSelector } from '../../../core/redux/hooks';

const UserDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { list, loading, error } = useAppSelector(state => state.user);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div style={{ padding: 4 }}>
      <p >
        User Dashboard
      </p>

      {loading && 'loading..'}
      {error && <div>{error}</div>}

      {!loading && !error && list.length === 0 && <p>No users found.</p>}

      {!loading && list.map(user => <UserCard key={user.id} user={user} />)}
    </div>
  );
};

export default UserDashboard;
