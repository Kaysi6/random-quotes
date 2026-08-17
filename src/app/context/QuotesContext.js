'use client';

import { createContext, useState } from 'react';
import { quotes as initialQuotes } from '@/app/quotes';
import { userId } from '@/lib/auth';

export const QuotesContext = createContext(undefined);

const updatedInitialQuotes = initialQuotes.map((quote) => ({
  ...quote,
  likedBy: [],
}));

export function QuotesContextProvider({ children }) {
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

  return (
    <QuotesContext
      value={{
        quotes,
        index,
        handleLike,
        handleNextClick,
        handlePrevClick,
      }}
    >
      {children}
    </QuotesContext>
  );
}
