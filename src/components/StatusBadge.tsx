import { TicketStatus, TicketPriority, TicketCategory } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: TicketStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig = {
    open: { label: 'Open', className: 'bg-status-open-bg text-status-open-foreground border-status-open/20' },
    in_progress: { label: 'In Progress', className: 'bg-status-in-progress-bg text-status-in-progress-foreground border-status-in-progress/20' },
    resolved: { label: 'Resolved', className: 'bg-status-resolved-bg text-status-resolved-foreground border-status-resolved/20' },
  };

  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={cn(config.className, 'font-medium', className)}>
      {config.label}
    </Badge>
  );
}

interface PriorityBadgeProps {
  priority: TicketPriority;
  className?: string;
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const priorityConfig = {
    low: { label: 'Low', className: 'bg-priority-low-bg text-priority-low border-priority-low/20' },
    medium: { label: 'Medium', className: 'bg-priority-medium-bg text-priority-medium border-priority-medium/20' },
    high: { label: 'High', className: 'bg-priority-high-bg text-priority-high border-priority-high/20' },
    critical: { label: 'Critical', className: 'bg-priority-critical-bg text-priority-critical border-priority-critical/20' },
  };

  const config = priorityConfig[priority];

  return (
    <Badge variant="outline" className={cn(config.className, 'font-medium', className)}>
      {config.label}
    </Badge>
  );
}

interface CategoryBadgeProps {
  category: TicketCategory;
  className?: string;
}

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const categoryLabels: Record<TicketCategory, string> = {
    system: 'System',
    network: 'Network',
    software: 'Software',
    hardware: 'Hardware',
    other: 'Other',
  };

  return (
    <Badge variant="secondary" className={cn('font-medium', className)}>
      {categoryLabels[category]}
    </Badge>
  );
}
