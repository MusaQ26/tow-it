import { Colors } from '../constants/theme';
import { useThemeStore } from '../stores/theme-store';

// Get current theme colors
export function useColors() {
  const mode = useThemeStore((s) => s.mode);
  return Colors[mode];
}

// Format date
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Format time
export function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });
}

// Truncate text
export function truncate(str: string, maxLen: number): string {
  return str.length > maxLen ? str.slice(0, maxLen - 3) + '...' : str;
}

// Generate initials from name
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// Random ID
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}
