'use client';

import { QuoteText } from '@/components/QuoteText';
import { AuthorText } from '@/components/AuthorText';
import { Card } from '@/components/card';
import { useContext } from 'react';
import { QuotesContext } from '@/app/context/QuotesContext';
import Link from 'next/link';
import { userId } from '@/lib/auth';
import { Button } from '@/components/button';

export default function FavouriteQuotesPage() {
  const { quotes, unlikeQuote } = useContext(QuotesContext);

  const likedQuotes = quotes.filter((quote) => quote.likedBy.includes(userId));

  return (
    <main className='flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start'>
      {likedQuotes.map((quote) => (
        <Card key={quote.id}>
          <QuoteText> {quote.quote}</QuoteText>
          <AuthorText> {quote.author}</AuthorText>
          <Button
            onClick={() => unlikeQuote(quote.id)}
            label={'♥︎'}
            variant='icon'
          />
        </Card>
      ))}
      {likedQuotes.length === 0 ? (
        <h1>
          Any quotes aren't liked yet. Please check
          <Link
            className='text-blue-400  hover:text-blue-900 font-medium'
            href='/'
          >
            {' '}
            here!!
          </Link>
        </h1>
      ) : (
        <></>
      )}
    </main>
  );
}
