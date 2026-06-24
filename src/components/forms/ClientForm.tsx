import { zodResolver } from '@hookform/resolvers/zod';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormTextField } from '@components/forms/fields';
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
      <DialogContent sx={{ pt: 1 }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="Nome"
              {...register('nome')}
              error={!!errors.nome}
              helperText={errors.nome?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField
              label="E-mail"
              type="email"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Telefone" {...register('telefone')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Empresa" {...register('empresa')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormTextField label="Documento" {...register('documento')} />
          </Grid>
          <Grid size={12}>
            <FormTextField
              label="Observações"
              multiline
              minRows={3}
              {...register('observacoes')}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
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
