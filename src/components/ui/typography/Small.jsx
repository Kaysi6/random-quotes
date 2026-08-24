import { cn } from '@/lib/utils';

export function Small({ children, className }) {
  return (
    <span className={cn('text-sm leading-none font-medium', className)}>
      {children}
    </span>
  );
}