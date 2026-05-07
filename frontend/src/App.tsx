import { useEffect, useState } from 'react';
import { usersService } from './services/usersService';
import { UserForm } from './components/UserForm';
import { UserList } from './components/UserList';
import type { User } from './types/user';
import type { UserFormValues } from './schemas/userSchema';

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      const data = await usersService.getAll();
      setUsers(data);
    } catch {
      setError('Error al cargar los usuarios');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (data: UserFormValues) => {
    setLoading(true);
    setError(null);
    try {
      if (selectedUser) {
        const updated = await usersService.update(selectedUser.id, data);
        setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
        setSelectedUser(null);
      } else {
        const created = await usersService.create(data);
        setUsers((prev) => [...prev, created]);
      }
    } catch {
      setError('Error al guardar el usuario');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar este usuario?')) return;
    try {
      await usersService.remove(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      if (selectedUser?.id === id) setSelectedUser(null);
    } catch {
      setError('Error al eliminar el usuario');
    }
  };

  return (
    <div style={{ padding: 32, fontFamily: 'sans-serif', maxWidth: 900, margin: '0 auto' }}>
      <h1>Gestión de usuarios</h1>

      {error && (
        <p style={{ color: 'red', background: '#fff0f0', padding: 8, borderRadius: 4 }}>
          {error}
        </p>
      )}

      <UserForm
        onSubmit={handleSubmit}
        selectedUser={selectedUser}
        onCancel={() => setSelectedUser(null)}
        isLoading={loading}
      />

      <hr style={{ margin: '32px 0' }} />

      <h2>Usuarios ({users.length})</h2>
      <UserList
        users={users}
        onEdit={setSelectedUser}
        onDelete={handleDelete}
        selectedId={selectedUser?.id}
      />
    </div>
  );
}
