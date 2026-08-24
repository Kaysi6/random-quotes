import {
  Card as ShadcnCard,
  CardContent,
  CardFooter,
} from '@/components/ui/card';

export function Card({ children, footer }) {
  return (
    <ShadcnCard className='w-full min-h-64 my-8'>
      <CardContent className='flex flex-col gap-8'>{children}</CardContent>
      {footer && (
        <CardFooter className='flex justify-between my-auto p-8 border'>
          {footer}
        </CardFooter>
      )}
    </ShadcnCard>
  );
}
