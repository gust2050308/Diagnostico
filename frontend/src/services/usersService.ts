import api from '../lib/axios';
import type { User } from '../types/user';
import type { UserFormValues } from '../schemas/userSchema';

export const usersService = {
  getAll: (): Promise<User[]> =>
    api.get<User[]>('/users').then((r) => r.data),

  getOne: (id: string): Promise<User> =>
    api.get<User>(`/users/${id}`).then((r) => r.data),

  create: (data: UserFormValues): Promise<User> =>
    api.post<User>('/users', data).then((r) => r.data),

  update: (id: string, data: UserFormValues): Promise<User> =>
    api.put<User>(`/users/${id}`, data).then((r) => r.data),

  remove: (id: string): Promise<User> =>
    api.delete<User>(`/users/${id}`).then((r) => r.data),
};
