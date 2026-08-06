'use client';

import { quotes as initialQuotes } from '@/app/quotes';
import { useState } from 'react';
import { Button } from '@/components/button';
import { QuoteText } from '@/components/QuoteText';
import { AuthorText } from '@/components/AuthorText';
import { Card } from '@/components/card';

const userId = 'user-1';

const updatedInitialQuotes = initialQuotes.map((quote) => ({
  ...quote,
  likedBy: [],
}));

export default function Home() {
  const [index, setIndex] = useState(0);
  const [quotes, setQuotes] = useState(updatedInitialQuotes);

  function handleNextClick() {
    if (index < quotes.length - 1) setIndex(index + 1);
  }

  function handlePrevClick() {
    if (index > 0) {
      setIndex(index - 1);
    }
  }

  function handleLike() {
    setQuotes((prevQuotes) => {
      return prevQuotes.map((quote, elementIndex) => {
        if (elementIndex === index) {
          const isLiked = quote.likedBy.includes(userId);
          return {
            ...quote,
            likedBy: isLiked
              ? quote.likedBy.filter((id) => id !== userId)
              : [...quote.likedBy, userId],
          };
        }

        return quote;
      });
    });
  }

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
              onClick={handleLike}
              label={isLikedQuote ? '👍🏻' : '👎🏻'}
              variant='icon'
            />
          </div>
        </Card>
      </main>
    </div>
  );
}
