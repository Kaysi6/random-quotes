'use client';

import { useContext } from 'react';
import { Button } from '@/components/ui/button';
import { QuoteText } from '@/components/QuoteText';
import { AuthorText } from '@/components/AuthorText';
import { Card } from '@/components/card';
import { QuotesContext } from '@/app/context/QuotesContext';
import { userId } from '@/lib/auth';
import Link from 'next/link';
import { Small } from '@/components/ui/typography/Small';

export default function Home() {
  const {
    quotes,
    index,
    likeQuote,
    unlikeQuote,
    handleNextClick,
    handlePrevClick,
  } = useContext(QuotesContext);

  const isLikedQuote = quotes[index].likedBy.includes(userId);
  return (
    <div className='flex flex-col flex-1 items-center justify-center'>
      <main className='flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-12 px-4 sm:py-16 sm:px-8 md:py-24 md:px-12 lg:py-32 lg:px-16 sm:items-start'>
        <Card>
          <QuoteText> {quotes[index].quote}</QuoteText>
          <AuthorText> {quotes[index].author}</AuthorText>

          <div className='flex flex-wrap gap-4 items-center justify-center mt-8'>
            <Button onClick={handlePrevClick} disabled={index === 0}>
              Previous quote
            </Button>
            <Button
              onClick={handleNextClick}
              disabled={index === quotes.length - 1}
              size='lg'
            >
              Next quote
            </Button>
            <Button
              onClick={() =>
                isLikedQuote
                  ? unlikeQuote(quotes[index].id)
                  : likeQuote(quotes[index].id)
              }
              variant='ghost'
              size='lg'
              aria-label={
                isLikedQuote ? 'Unlike this quote' : 'Like this quote'
              }
            >
              {isLikedQuote ? '♥︎' : '♡'}
            </Button>
          </div>
        </Card>
        <Card
          footer={
            <>
              <Small>
                Click{' '}
                <Link
                  href='/user/quotes/liked'
                  className='text-primary underline hover:opacity-80 font-medium'
                >
                  here!!
                </Link>{' '}
                to see liked quotes.
              </Small>
              <Small>
                Click{' '}
                <Link
                  href='/user/settings'
                  className='text-primary underline hover:opacity-80 font-medium'
                >
                  here!!
                </Link>{' '}
                to see your settings.
              </Small>
            </>
          }
        ></Card>
      </main>
    </div>
  );
}
