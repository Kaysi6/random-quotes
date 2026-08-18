'use client';

import { useContext } from 'react';
import { Button } from '@/components/button';
import { QuoteText } from '@/components/QuoteText';
import { AuthorText } from '@/components/AuthorText';
import { Card } from '@/components/card';
import { QuotesContext } from '@/app/context/QuotesContext';
import { userId } from '@/lib/auth';
import Link from 'next/link';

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
    <div className='flex flex-col flex-1 items-center justify-center  dark:bg-black'>
      <main className='flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start'>
        <Card>
          <QuoteText> {quotes[index].quote}</QuoteText>
          <AuthorText> {quotes[index].author}</AuthorText>

          <div className='flex gap-4 items-center justify-center mt-8'>
            <Button
              onClick={handlePrevClick}
              label={'Previous quote'}
              disabled={index === 0}
            />
            <Button
              onClick={handleNextClick}
              disabled={index === quotes.length - 1}
              label={'Next quote'}
              variant='primary'
            />
            <Button
              onClick={() =>
                isLikedQuote
                  ? unlikeQuote(quotes[index].id)
                  : likeQuote(quotes[index].id)
              }
              label={isLikedQuote ? '♥︎' : '♡'}
              variant='icon'
            />
          </div>
        </Card>
        <h2>
          Click{' '}
          <Link
            href='/user/quotes/liked'
            className='text-blue-400  hover:text-blue-900 font-medium'
          >
            here!!
          </Link>{' '}
          to see liked quotes.
        </h2>
      </main>
    </div>
  );
}
