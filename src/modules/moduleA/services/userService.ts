import axiosInstance from '../../../core/api/axiosInstance';
import User from '../../../shared/types/userTypes';

export const getUsers = () => axiosInstance.get<User[]>('/users');
export const getUserById = (id: number) => axiosInstance.get<User>(`/users/${id}`);
export const createUser = (data: Partial<User>) => axiosInstance.post<User>('/users', data);
export const updateUser = (id: number, data: Partial<User>) =>
  axiosInstance.patch<User>(`/users/${id}`, data);
export const deleteUser = (id: number) => axiosInstance.delete(`/users/${id}`);
