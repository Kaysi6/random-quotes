'use client';
import { UserContext } from '@/app/context/UserContext';
import { useContext } from 'react';

export default function UserSettingsPage() {
  const { email, username } = useContext(UserContext);
  return (
    <div className='flex flex-col flex-1 items-center w-full mt-24'>
      <h1>Settings Page</h1>
      <h2>User Information</h2>
      <span>User Name: {username}</span>
      <span>Email: {email}</span>
    </div>
  );
}
