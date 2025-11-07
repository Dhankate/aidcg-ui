import { createAsyncThunk } from '@reduxjs/toolkit';
import { getUsers } from '../../../modules/moduleA/services/userService';
import { User } from '../../types/userTypes';

export const fetchUsers = createAsyncThunk<User[]>('user/fetchUsers', async () => {
  const response = await getUsers();
  return response.data;
});
