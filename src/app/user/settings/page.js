'use client';
import { UserContext } from '@/app/context/UserContext';
import { useContext } from 'react';
import { H1 } from '@/components/ui/typography/H1';
import { Small } from '@/components/ui/typography/Small';
import { Card } from '@/components/card';

export default function UserSettingsPage() {
  const { email, username } = useContext(UserContext);
  return (
    <div className='flex flex-col flex-1 items-center justify-center'>
      <main className='flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-12 px-4 sm:py-16 sm:px-8 md:py-24 md:px-12 lg:py-32 lg:px-16'>
        <Card>
          <H1>Settings Page</H1>
          <h2>User Information</h2>
          <Small>User Name: {username}</Small>
          <Small>Email: {email}</Small>
        </Card>
      </main>
    </div>
  );
}
