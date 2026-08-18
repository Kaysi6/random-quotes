'use client';

import { createContext, useState } from 'react';
import { quotes as initialQuotes } from '@/app/quotes';
import { userId } from '@/lib/auth';

export const QuotesContext = createContext(undefined);

const updatedInitialQuotes = initialQuotes.map((quote, index) => ({
  ...quote,
  likedBy: [],
  id: index,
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

  function likeQuote(quoteId) {
    setQuotes((prevQuotes) => {
      return prevQuotes.map((quote) => {
        if (quote.id === quoteId) {
          return {
            ...quote,
            likedBy: [...quote.likedBy, userId],
          };
        }
        return quote;
      });
    });
  }

  function unlikeQuote(quoteId) {
    setQuotes((prevQuotes) => {
      return prevQuotes.map((quote) => {
        if (quote.id === quoteId) {
          return {
            ...quote,
            likedBy: quote.likedBy.filter((id) => id !== userId),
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
        likeQuote,
        unlikeQuote,
        handleNextClick,
        handlePrevClick,
      }}
    >
      {children}
    </QuotesContext>
  );
}
