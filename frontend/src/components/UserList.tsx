import type { User } from '../types/user';

interface UserListProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
  selectedId?: string | null;
}

export function UserList({ users, onEdit, onDelete, selectedId }: UserListProps) {
  if (users.length === 0) {
    return <p>No hay usuarios registrados.</p>;
  }

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={th}>Email</th>
          <th style={th}>Nombre</th>
          <th style={th}>Edad</th>
          <th style={th}>Teléfono</th>
          <th style={th}>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr
            key={user.id}
            style={{ background: selectedId === user.id ? '#f0f4ff' : undefined }}
          >
            <td style={td}>{user.email}</td>
            <td style={td}>{user.name ?? '—'}</td>
            <td style={td}>{user.age ?? '—'}</td>
            <td style={td}>{user.telephone ?? '—'}</td>
            <td style={{ ...td, display: 'flex', gap: 6 }}>
              <button onClick={() => onEdit(user)}>Editar</button>
              <button onClick={() => onDelete(user.id)} style={{ color: 'red' }}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const th: React.CSSProperties = {
  textAlign: 'left',
  padding: '8px 12px',
  borderBottom: '2px solid #ddd',
};

const td: React.CSSProperties = {
  padding: '8px 12px',
  borderBottom: '1px solid #eee',
};
