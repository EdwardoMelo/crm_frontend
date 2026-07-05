import { Box, Typography } from '@mui/material';
import { DetailField } from '@components/dialogs/DetailField';
import { DetailSection } from '@components/dialogs/DetailSection';
import { ProjectFilesSection } from '@components/files/ProjectFilesSection';
import { StatusChip } from '@components/common/StatusChip';
import type { ProjectResponse } from '@app-types/response';
import { projectStatusLabels } from '@utils/statusLabels';
import { formatCurrency, formatDate, formatDateTime } from '@utils/index';

interface ProjectDetailContentProps {
  project: ProjectResponse;
  clientName?: string;
}

export function ProjectDetailContent({ project, clientName }: ProjectDetailContentProps) {
  return (
    <>
      <DetailSection title="Projeto">
        <DetailField label="Título" value={project.titulo} fullWidth />
        <DetailField
          label="Cliente"
          value={clientName ?? (project.clienteId != null ? `#${project.clienteId}` : 'Sem cliente')}
        />
        <DetailField label="Valor total" value={formatCurrency(project.valorTotal)} />
        <DetailField
          label="Status"
          value={
            <StatusChip
              label={projectStatusLabels[project.status]}
              status={project.status}
            />
          }
        />
        <DetailField label="Data início" value={formatDate(project.dataInicio)} />
        <DetailField label="Previsão de término" value={formatDate(project.dataFimPrevista)} />
        {project.budgetId && (
          <DetailField label="Orçamento origem" value={`#${project.budgetId}`} />
        )}
      </DetailSection>

      {project.descricao && (
        <Box sx={{ mb: 3, p: 2, borderRadius: 2, bgcolor: 'grey.50', border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
            Descrição
          </Typography>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
            {project.descricao}
          </Typography>
        </Box>
      )}

      <DetailSection title="Registro">
        <DetailField label="Criado em" value={formatDateTime(project.createdAt)} />
        <DetailField label="Atualizado em" value={formatDateTime(project.updatedAt)} />
      </DetailSection>

      <ProjectFilesSection projectId={project.id} />
    </>
  );
}
