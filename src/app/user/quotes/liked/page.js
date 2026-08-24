'use client';

import { QuoteText } from '@/components/QuoteText';
import { AuthorText } from '@/components/AuthorText';
import { Card } from '@/components/card';
import { useContext } from 'react';
import { QuotesContext } from '@/app/context/QuotesContext';
import Link from 'next/link';
import { userId } from '@/lib/auth';
import { Button } from '@/components/ui/button';

export default function FavouriteQuotesPage() {
  const { quotes, unlikeQuote } = useContext(QuotesContext);

  const likedQuotes = quotes.filter((quote) => quote.likedBy.includes(userId));

  return (
    <div className='flex flex-col flex-1 items-center justify-center'>
      <main className='flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-12 px-4 sm:py-16 sm:px-8 md:py-24 md:px-12 lg:py-32 lg:px-16 sm:items-start'>
        {likedQuotes.map((quote) => (
          <Card key={quote.id}>
            <QuoteText> {quote.quote}</QuoteText>
            <AuthorText> {quote.author}</AuthorText>
            <Button
              onClick={() => unlikeQuote(quote.id)}
              aria-label='Unlike this quote.'
              variant='ghost'
              size='lg'
            >
              ♥
            </Button>
          </Card>
        ))}
        {likedQuotes.length === 0 && (
          <p>
            Any quotes aren't liked yet. Please check
            <Link
              className='text-primary underline hover:opacity-80 font-medium'
              href='/'
            >
              {' '}
              here!!
            </Link>
          </p>
        )}
      </main>
    </div>
  );
}
