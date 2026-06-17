import { zodResolver } from '@hookform/resolvers/zod';
import { Button, DialogActions, DialogContent, Grid, TextField } from '@mui/material';
import { clientSchema, type ClientFormData } from '@components/forms/schemas';
import type { ClientResponse } from '@app-types/response';
import { useForm } from 'react-hook-form';

interface ClientFormProps {
  defaultValues?: Partial<ClientResponse>;
  loading?: boolean;
  onSubmit: (data: ClientFormData) => void;
  onCancel: () => void;
}

export function ClientForm({ defaultValues, loading, onSubmit, onCancel }: ClientFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      nome: defaultValues?.nome ?? '',
      email: defaultValues?.email ?? '',
      telefone: defaultValues?.telefone ?? '',
      empresa: defaultValues?.empresa ?? '',
      documento: defaultValues?.documento ?? '',
      observacoes: defaultValues?.observacoes ?? '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Nome"
              fullWidth
              {...register('nome')}
              error={!!errors.nome}
              helperText={errors.nome?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="E-mail"
              fullWidth
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField label="Telefone" fullWidth {...register('telefone')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField label="Empresa" fullWidth {...register('empresa')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField label="Documento" fullWidth {...register('documento')} />
          </Grid>
          <Grid size={12}>
            <TextField label="Observações" fullWidth multiline rows={3} {...register('observacoes')} />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" variant="contained" disabled={loading}>
          Salvar
        </Button>
      </DialogActions>
    </form>
  );
}
