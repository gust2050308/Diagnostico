import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userSchema, type UserFormValues } from '../schemas/userSchema';
import type { User } from '../types/user';

interface UserFormProps {
  onSubmit: (data: UserFormValues) => void;
  selectedUser?: User | null;
  onCancel?: () => void;
  isLoading?: boolean;
}

export function UserForm({ onSubmit, selectedUser, onCancel, isLoading }: UserFormProps) {
  const form = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: { email: '', name: '', age: undefined, telephone: '' },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = form;

  useEffect(() => {
    if (selectedUser) {
      reset({
        email: selectedUser.email,
        name: selectedUser.name ?? '',
        age: selectedUser.age,
        telephone: selectedUser.telephone ?? '',
      });
    } else {
      reset({ email: '', name: '', age: undefined, telephone: '' });
    }
  }, [selectedUser, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 400 }}>
      <h3 style={{ margin: 0 }}>{selectedUser ? 'Editar usuario' : 'Crear usuario'}</h3>

      <label>
        Email *
        <input {...register('email')} type="email" placeholder="correo@ejemplo.com" />
        {errors.email && <span style={{ color: 'red', fontSize: 12 }}>{errors.email.message}</span>}
      </label>

      <label>
        Nombre
        <input {...register('name')} type="text" placeholder="Nombre completo" />
      </label>

      <label>
        Edad
        <input {...register('age')} type="number" placeholder="25" min={1} />
        {errors.age && <span style={{ color: 'red', fontSize: 12 }}>{errors.age.message}</span>}
      </label>

      <label>
        Teléfono
        <input {...register('telephone')} type="text" placeholder="+1234567890" />
      </label>

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Guardando...' : selectedUser ? 'Actualizar' : 'Crear'}
        </button>
        {selectedUser && (
          <button type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
