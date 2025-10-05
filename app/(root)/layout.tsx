import { isAuthenticated } from '@/lib/actions/auth.action';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React, { ReactNode } from 'react'
import { is } from 'zod/v4/locales';
import {Bot } from "lucide-react"

const RootLayout = async ({children}: {children: ReactNode}) => {
  const isUserAuthenticated = await isAuthenticated();
  if(!isUserAuthenticated) redirect('/sign-in');
  return (
    <div className='p-1'>
      <nav>
        <Link href="/" className="flex items-center gap-2">
          <div className="flex justify-center">
            <Bot className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-primary-100 font-medium text-2xl">Orrica.ai</h2>
        </Link>
      </nav>

      {children}</div>
  )
}

export default RootLayout