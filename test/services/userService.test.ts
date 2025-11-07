import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import * as userService from '../../src/services/userService';

const mock = new MockAdapter(axios);

describe('userService', () => {
  it('fetches all users', async () => {
    const mockUsers = [{ id: 1, name: 'Alice' }];
    mock.onGet('/users').reply(200, mockUsers);

    const response = await userService.getUsers();
    expect(response.data).toEqual(mockUsers);
  });

  it('fetches user by ID', async () => {
    const mockUser = { id: 1, name: 'Alice' };
    mock.onGet('/users/1').reply(200, mockUser);

    const response = await userService.getUserById(1);
    expect(response.data).toEqual(mockUser);
  });
});
