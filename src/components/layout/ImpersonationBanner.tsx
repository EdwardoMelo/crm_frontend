import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Alert, Box, Button } from '@mui/material';
import { stopImpersonation } from '@store/slices/impersonation/impersonationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { useNavigate } from 'react-router-dom';

export function ImpersonationBanner() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { active } = useAppSelector((state) => state.impersonation);

  if (!active) {
    return null;
  }

  return (
    <Box sx={{ px: { xs: 2, sm: 3, md: 4 }, pt: 2, maxWidth: 1400, width: '100%', mx: 'auto' }}>
      <Alert
        severity="info"
        action={
          <Button
            color="inherit"
            size="small"
            startIcon={<ArrowBackIcon />}
            onClick={() => {
              dispatch(stopImpersonation());
              navigate('/admin/tenants');
            }}
          >
            Voltar ao admin
          </Button>
        }
      >
        Visualizando como: <strong>{active.tenantNome}</strong>
      </Alert>
    </Box>
  );
}
