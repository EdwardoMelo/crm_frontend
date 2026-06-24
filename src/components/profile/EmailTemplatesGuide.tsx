import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
import CloseIcon from '@mui/icons-material/Close';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import {
  Box,
  Button,
  Collapse,
  Paper,
  Stack,
  Typography,
  alpha,
} from '@mui/material';
import { useState } from 'react';

type GuideSection = 'purpose' | 'howTo';

const GUIDE_BUTTONS: {
  id: GuideSection;
  label: string;
  icon: typeof HelpOutlineOutlinedIcon;
}[] = [
  { id: 'purpose', label: 'Para que serve?', icon: HelpOutlineOutlinedIcon },
  { id: 'howTo', label: 'Como usar?', icon: AutoStoriesOutlinedIcon },
];

function VariableToken({ children }: { children: string }) {
  return (
    <Box
      component="code"
      sx={{
        px: 0.75,
        py: 0.25,
        borderRadius: 1,
        bgcolor: 'grey.100',
        border: '1px solid',
        borderColor: 'grey.200',
        fontFamily: 'monospace',
        fontSize: '0.8rem',
        color: 'primary.dark',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </Box>
  );
}

function ExampleBlock({
  title,
  assunto,
  corpo,
  tone,
}: {
  title: string;
  assunto: string;
  corpo: string;
  tone: 'template' | 'sent';
}) {
  const isTemplate = tone === 'template';

  return (
    <Paper
      variant="outlined"
      sx={{
        flex: 1,
        minWidth: 0,
        p: 2,
        borderRadius: 2,
        bgcolor: isTemplate ? 'grey.50' : alpha('#2563EB', 0.04),
        borderColor: isTemplate ? 'grey.200' : alpha('#2563EB', 0.25),
      }}
    >
      <Typography
        variant="overline"
        sx={{
          display: 'block',
          mb: 1.5,
          letterSpacing: 1,
          color: isTemplate ? 'text.secondary' : 'primary.main',
        }}
      >
        {title}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
        Assunto
      </Typography>
      <Typography variant="body2" sx={{ mb: 1.5, fontWeight: 500 }}>
        {assunto}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
        Corpo
      </Typography>
      <Typography variant="body2" sx={{ whiteSpace: 'pre-line', lineHeight: 1.6 }}>
        {corpo}
      </Typography>
    </Paper>
  );
}

function PurposeContent() {
  return (
    <Stack spacing={2}>
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
        Templates de e-mail são modelos reutilizáveis para enviar orçamentos aos seus clientes.
        Em vez de escrever a mesma mensagem toda vez, você salva um modelo e o reutiliza sempre
        que precisar.
      </Typography>
      <Box
        component="ul"
        sx={{
          m: 0,
          pl: 2.5,
          '& li': { typography: 'body2', color: 'text.secondary', lineHeight: 1.7, mb: 0.75 },
        }}
      >
        <li>Padronize a comunicação com seus clientes e economize tempo no dia a dia.</li>
        <li>
          Use variáveis como <VariableToken>{'{{cliente.nome}}'}</VariableToken> para personalizar
          cada envio automaticamente.
        </li>
        <li>
          Crie templates aqui no perfil ou salve um modelo ao enviar um orçamento pela tela de
          orçamentos.
        </li>
        <li>
          No momento do envio, o sistema substitui cada variável pelos dados reais do orçamento,
          cliente, empresa e usuário logado.
        </li>
      </Box>
    </Stack>
  );
}

function HowToContent() {
  return (
    <Stack spacing={2.5}>
      <Box
        component="ol"
        sx={{
          m: 0,
          pl: 2.5,
          '& li': { typography: 'body2', color: 'text.secondary', lineHeight: 1.7, mb: 1 },
        }}
      >
        <li>
          Clique em <strong>Novo template</strong> e preencha nome, assunto e corpo do e-mail.
        </li>
        <li>
          Insira variáveis clicando nos chips ao lado do editor ou digitando no formato{' '}
          <VariableToken>{'{{chave.da.variavel}}'}</VariableToken> — por exemplo,{' '}
          <VariableToken>{'{{cliente.nome}}'}</VariableToken> ou{' '}
          <VariableToken>{'{{orcamento.valorFormatado}}'}</VariableToken>.
        </li>
        <li>
          As variáveis também podem ser usadas no <strong>assunto</strong> do e-mail, não apenas no
          corpo.
        </li>
        <li>
          Ao enviar um orçamento, selecione o template desejado. O sistema troca cada variável pelo
          valor correspondente naquele envio — o cliente recebe o texto já personalizado.
        </li>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }} gutterBottom>
          Exemplo: do template ao e-mail enviado
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
          No template você escreve com variáveis. No envio, elas assumem os valores reais daquele
          orçamento e cliente:
        </Typography>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          sx={{ alignItems: { xs: 'stretch', md: 'center' } }}
        >
          <ExampleBlock
            title="No template (salvo)"
            assunto="Orçamento {{orcamento.titulo}} — {{empresa.nome}}"
            corpo={
              'Olá {{cliente.nome}},\n\n' +
              'Segue o orçamento "{{orcamento.titulo}}" no valor de {{orcamento.valorFormatado}}.\n\n' +
              'Validade: {{orcamento.validadeFormatada}}.\n\n' +
              'Atenciosamente,\n{{usuario.nome}} — {{empresa.nome}}'
            }
            tone="template"
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'primary.main',
              flexShrink: 0,
            }}
          >
            <ArrowForwardIcon sx={{ display: { xs: 'none', md: 'block' } }} />
            <Box
              component="span"
              sx={{
                display: { xs: 'block', md: 'none' },
                typography: 'caption',
                fontWeight: 600,
                color: 'primary.main',
              }}
            >
              ↓ no envio vira ↓
            </Box>
          </Box>
          <ExampleBlock
            title="No envio (e-mail real)"
            assunto="Orçamento Reforma Cozinha — Domidy Arquitetura"
            corpo={
              'Olá Maria Silva,\n\n' +
              'Segue o orçamento "Reforma Cozinha" no valor de R$ 12.500,00.\n\n' +
              'Validade: 15/07/2026.\n\n' +
              'Atenciosamente,\nJoão Pereira — Domidy Arquitetura'
            }
            tone="sent"
          />
        </Stack>
      </Box>
    </Stack>
  );
}

export function EmailTemplatesGuide() {
  const [activeSection, setActiveSection] = useState<GuideSection | null>(null);

  const toggleSection = (section: GuideSection) => {
    setActiveSection((current) => (current === section ? null : section));
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
        {GUIDE_BUTTONS.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id;

          return (
            <Button
              key={id}
              variant={isActive ? 'contained' : 'outlined'}
              color={isActive ? 'primary' : 'inherit'}
              startIcon={<Icon />}
              endIcon={
                isActive ? (
                  <CloseIcon sx={{ fontSize: '1rem !important', opacity: 0.8 }} />
                ) : undefined
              }
              onClick={() => toggleSection(id)}
              sx={{
                justifyContent: 'flex-start',
                px: 2,
                py: 1,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                borderColor: isActive ? 'primary.main' : 'grey.300',
                color: isActive ? 'primary.contrastText' : 'text.primary',
                bgcolor: isActive ? 'primary.main' : 'background.paper',
                boxShadow: isActive ? 2 : 0,
                '&:hover': {
                  bgcolor: isActive ? 'primary.dark' : alpha('#2563EB', 0.04),
                  borderColor: isActive ? 'primary.dark' : 'primary.light',
                },
              }}
            >
              {label}
            </Button>
          );
        })}
      </Stack>

      <Collapse in={activeSection === 'purpose'} unmountOnExit>
        <Paper
          elevation={0}
          sx={{
            mt: 2,
            p: 2.5,
            borderRadius: 2,
            border: '1px solid',
            borderColor: alpha('#2563EB', 0.2),
            bgcolor: alpha('#2563EB', 0.03),
          }}
        >
          <PurposeContent />
        </Paper>
      </Collapse>

      <Collapse in={activeSection === 'howTo'} unmountOnExit>
        <Paper
          elevation={0}
          sx={{
            mt: 2,
            p: 2.5,
            borderRadius: 2,
            border: '1px solid',
            borderColor: alpha('#2563EB', 0.2),
            bgcolor: alpha('#2563EB', 0.03),
          }}
        >
          <HowToContent />
        </Paper>
      </Collapse>
    </Box>
  );
}
