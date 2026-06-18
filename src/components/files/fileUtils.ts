import DescriptionIcon from '@mui/icons-material/Description';
import ImageIcon from '@mui/icons-material/Image';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import TableChartIcon from '@mui/icons-material/TableChart';
import type { SvgIconComponent } from '@mui/icons-material';

const IMAGE_MIME_PREFIX = 'image/';

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function canPreview(mimeType: string): boolean {
  return (
    mimeType === 'application/pdf' ||
    mimeType === 'text/csv' ||
    mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
    mimeType.startsWith(IMAGE_MIME_PREFIX)
  );
}

export function getFileIcon(mimeType: string): SvgIconComponent {
  if (mimeType === 'application/pdf') return DescriptionIcon;
  if (
    mimeType === 'text/csv' ||
    mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ) {
    return TableChartIcon;
  }
  if (mimeType.startsWith(IMAGE_MIME_PREFIX)) return ImageIcon;
  return InsertDriveFileIcon;
}

export function isImageMime(mimeType: string): boolean {
  return mimeType.startsWith(IMAGE_MIME_PREFIX);
}

export function isPdfMime(mimeType: string): boolean {
  return mimeType === 'application/pdf';
}

export function isCsvMime(mimeType: string): boolean {
  return mimeType === 'text/csv';
}

export function isXlsxMime(mimeType: string): boolean {
  return mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
}
