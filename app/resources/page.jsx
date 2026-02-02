import { redirect } from 'next/dist/server/api-utils'
import React from 'react'
import Client from '../contribute/client'
import { auth } from '@/auth'

const page = async () => {
  const session = await auth()
  if (!session) {
    redirect ("/auth/signin")
  }
  return (
    <div>
      <Client session={session}/>
    </div>
  )
}

export default page