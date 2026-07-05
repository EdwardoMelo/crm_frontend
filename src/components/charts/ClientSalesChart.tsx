import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Box, Card, CardContent, Collapse, IconButton, Typography } from '@mui/material';
import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ClientResponse } from '@app-types/response';
import { formatCurrency } from '@utils/index';

interface ClientSalesChartProps {
  clients: ClientResponse[];
  limit?: number;
}

export function ClientSalesChart({ clients, limit = 6 }: ClientSalesChartProps) {
  const [expanded, setExpanded] = useState(true);
  const data = [...clients]
    .filter((client) => client.valorOrcado > 0 || client.valorVendido > 0)
    .sort((a, b) => b.valorOrcado - a.valorOrcado)
    .slice(0, limit)
    .map((client) => ({
      nome: client.nome.length > 18 ? `${client.nome.slice(0, 18)}…` : client.nome,
      orcado: client.valorOrcado,
      vendido: client.valorVendido,
    }));

  if (data.length === 0) {
    return null;
  }

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h6" gutterBottom>
              Orçado vs vendido por cliente
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: expanded ? 2 : 0 }}>
              Compare propostas enviadas e vendas fechadas nos principais clientes.
            </Typography>
          </Box>
          <IconButton
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Recolher gráfico' : 'Expandir gráfico'}
            size="small"
            sx={{
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: (theme) => theme.transitions.create('transform'),
            }}
          >
            <ExpandMoreIcon />
          </IconButton>
        </Box>
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="nome" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => formatCurrency(Number(v))} width={96} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend />
              <Bar dataKey="orcado" name="Orçado" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              <Bar dataKey="vendido" name="Vendido" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Collapse>
      </CardContent>
    </Card>
  );
}
