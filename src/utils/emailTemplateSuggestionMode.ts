import type { EmailTemplateSuggestionMode } from '@app-types/request';

export function resolveSuggestionMode(
  assunto: string,
  corpo: string,
): EmailTemplateSuggestionMode {
  const stripPlaceholders = (text: string) => text.replace(/\{\{[^}]+\}\}/g, '').trim();
  const hasUserDraft = assunto.trim().length > 0 || stripPlaceholders(corpo).length > 0;
  return hasUserDraft ? 'improve' : 'generate';
}
