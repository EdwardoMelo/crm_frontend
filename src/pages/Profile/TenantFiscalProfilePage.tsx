import { Alert, Box, CircularProgress, Link, Snackbar } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { PageHeader } from '@components/common/PageHeader';
import { TenantFiscalForm } from '@components/forms/TenantFiscalForm';
import type { TenantFiscalFormData } from '@components/forms/schemas';
import { TenantFiscalService } from '@services/TenantFiscalService';
import type { TenantFiscalInfoResponse } from '@app-types/response';
import { useAppSelector } from '@store/hooks';
import { useCallback, useEffect, useState } from 'react';

export function TenantFiscalProfilePage() {
  const { user } = useAppSelector((state) => state.auth);
  const [fiscalInfo, setFiscalInfo] = useState<TenantFiscalInfoResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const loadFiscalInfo = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await TenantFiscalService.get();
      setFiscalInfo(data);
    } catch {
      setError('Não foi possível carregar os dados fiscais da empresa.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFiscalInfo();
  }, [loadFiscalInfo]);

  const handleSubmit = async (data: TenantFiscalFormData) => {
    setSaving(true);
    setError(null);
    try {
      const digitsOnly = (v: string) => v.replace(/\D/g, '');
      const payload = {
        razaoSocial: data.razaoSocial,
        nomeFantasia: data.nomeFantasia || undefined,
        cnpj: digitsOnly(data.cnpj),
        inscricaoEstadual: data.inscricaoEstadual || undefined,
        inscricaoMunicipal: data.inscricaoMunicipal || undefined,
        regimeTributario: data.regimeTributario || undefined,
        cnaePrincipal: data.cnaePrincipal || undefined,
        emailFiscal: data.emailFiscal || undefined,
        telefone: data.telefone || undefined,
        logradouro: data.logradouro || undefined,
        numero: data.numero || undefined,
        complemento: data.complemento || undefined,
        bairro: data.bairro || undefined,
        cep: data.cep ? digitsOnly(data.cep) : undefined,
        cidade: data.cidade || undefined,
        uf: data.uf?.toUpperCase() || undefined,
        codigoIbgeMunicipio: data.codigoIbgeMunicipio
          ? digitsOnly(data.codigoIbgeMunicipio)
          : undefined,
      };
      const saved = await TenantFiscalService.upsert(payload);
      setFiscalInfo(saved);
      setSuccess(true);
    } catch {
      setError('Não foi possível salvar os dados fiscais. Verifique os campos e tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <PageHeader
        title="Perfil da empresa"
        subtitle={
          user
            ? `Dados fiscais de ${user.tenantNome} para emissão de nota fiscal`
            : 'Dados fiscais para emissão de nota fiscal'
        }
      />

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {!fiscalInfo && (
        <Alert severity="info" sx={{ mb: 3 }}>
          Complete o cadastro fiscal da empresa. Essas informações serão usadas em integrações futuras de
          nota fiscal.
        </Alert>
      )}

      <Alert severity="info" sx={{ mb: 3 }}>
        Configure também os{' '}
        <Link component={RouterLink} to="/perfil/templates-orcamento">
          templates de e-mail
        </Link>{' '}
        para agilizar o envio de propostas aos clientes.
      </Alert>

      <TenantFiscalForm defaultValues={fiscalInfo} loading={saving} onSubmit={(d) => void handleSubmit(d)} />

      <Snackbar
        open={success}
        autoHideDuration={4000}
        onClose={() => setSuccess(false)}
        message="Dados fiscais salvos com sucesso."
      />
    </>
  );
}
