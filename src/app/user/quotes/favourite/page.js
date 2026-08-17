'use client';

import { QuoteText } from '@/components/QuoteText';
import { AuthorText } from '@/components/AuthorText';
import { Card } from '@/components/card';
import { useContext } from 'react';
import { QuotesContext } from '@/app/context/QuotesContext';
import Link from 'next/link';
import { userId } from '@/lib/auth';

export default function FavouriteQuotesPage() {
  const { quotes } = useContext(QuotesContext);

  const likedQuotes = quotes.filter((quote) => quote.likedBy.includes(userId));

  const likedQuote = [];
  return (
    <main className='flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start'>
      {likedQuote.map((quote) => (
        <Card key={quote.quote}>
          <QuoteText> {quote.quote}</QuoteText>
          <AuthorText> {quote.author}</AuthorText>
        </Card>
      ))}
      {likedQuote.length === 0 ? (
        <h1>
          Any quotes aren't liked yet. Please check
          <Link href='/'> here!!</Link>
        </h1>
      ) : (
        <></>
      )}
      ;
    </main>
  );
}
