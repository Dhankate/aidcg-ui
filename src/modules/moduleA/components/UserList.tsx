import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../redux/thunks/userThunks';
import { RootState } from '../redux/store';
import UserCard from './UserCard';
import { Alert } from 'antd';
// import { CircularProgress, Alert } from '@mui/material';

const UserList: React.FC = () => {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return 'loading...';
  if (error) return <Alert type="error" message={error}/>

  return (
    <>
      {list.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </>
  );
};

export default UserList;
