import { Badge } from '@/components/ui';
import type { ConnectionStatus } from '@/store/types';

export function ConnectionStatusBadge({ status }: { status: ConnectionStatus }) {
  if (status === 'mutual') return <Badge label="Mutual" tone="success" />;
  return <Badge label="Requested" tone="warn" />;
}
