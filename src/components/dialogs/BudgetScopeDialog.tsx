import BusinessIcon from '@mui/icons-material/Business';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import type { BudgetScope } from '@components/forms/schemas';

interface BudgetScopeDialogProps {
  open: boolean;
  onSelect: (scope: BudgetScope) => void;
  onClose: () => void;
}

interface ScopeOptionProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

function ScopeOption({ icon, title, description, onClick }: ScopeOptionProps) {
  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      sx={{
        flex: 1,
        p: 2.5,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        '&:hover': {
          borderColor: 'primary.main',
          bgcolor: 'action.hover',
        },
      }}
    >
      <Stack spacing={1} sx={{ alignItems: 'flex-start' }}>
        <Box sx={{ color: 'primary.main' }}>{icon}</Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Stack>
    </Box>
  );
}

export function BudgetScopeDialog({ open, onSelect, onClose }: BudgetScopeDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <span>Para quem é este orçamento?</span>
          <Tooltip
            title="Leads são potenciais clientes com dados essenciais (nome e contato). Clientes já estão cadastrados com informações completas. Ao aprovar um orçamento de um lead, você poderá convertê-lo em cliente."
            arrow
          >
            <InfoOutlinedIcon fontSize="small" color="action" sx={{ cursor: 'help' }} />
          </Tooltip>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
          <ScopeOption
            icon={<FilterAltIcon />}
            title="Lead"
            description="Um potencial cliente ainda não cadastrado. Ideal para propostas exploratórias."
            onClick={() => onSelect('lead')}
          />
          <ScopeOption
            icon={<BusinessIcon />}
            title="Cliente"
            description="Um cliente já cadastrado no sistema, com informações completas."
            onClick={() => onSelect('client')}
          />
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
