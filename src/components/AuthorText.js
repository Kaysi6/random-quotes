import { Small } from '@/components/ui/typography/Small';

export function AuthorText({ children }) {
  return <Small className='block text-right'>- {children}</Small>;
}
