import { cn } from '@/lib/utils'

type Status = 'Currently Developing' | 'MVP' | 'Done'

const statusStyles: Record<Status, string> = {
  'Currently Developing': 'border-amber-400/50 bg-amber-400/10 text-amber-300',
  'MVP': 'border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan',
  'Done': 'border-green-400/50 bg-green-400/10 text-green-400',
}

const statusDot: Record<Status, string> = {
  'Currently Developing': 'bg-amber-400 animate-pulse',
  'MVP': 'bg-neon-cyan animate-pulse',
  'Done': 'bg-green-400',
}

interface BadgeProps {
  status: Status
  className?: string
}

export function StatusBadge({ status, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono border backdrop-blur-sm',
        statusStyles[status],
        className,
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', statusDot[status])} />
      {status}
    </span>
  )
}

interface TechBadgeProps {
  label: string
}

export function TechBadge({ label }: TechBadgeProps) {
  return (
    <span className="inline-flex px-2 py-0.5 rounded text-xs font-mono border border-white/10 bg-white/5 text-gray-400">
      {label}
    </span>
  )
}
