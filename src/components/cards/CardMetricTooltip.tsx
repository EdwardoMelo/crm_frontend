import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { IconButton, Tooltip } from '@mui/material';

interface CardMetricTooltipProps {
  text: string;
}

export function CardMetricTooltip({ text }: CardMetricTooltipProps) {
  return (
    <Tooltip title={text} arrow placement="top">
      <IconButton
        size="small"
        aria-label="Entenda este indicador"
        sx={{ p: 0.25, color: 'text.secondary' }}
        onClick={(event) => event.stopPropagation()}
      >
        <InfoOutlinedIcon sx={{ fontSize: 16 }} />
      </IconButton>
    </Tooltip>
  );
}
