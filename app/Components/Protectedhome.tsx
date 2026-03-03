// checking token

'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

//This component wraps other components.
export default function Protectedhome({ children }: { children: React.ReactNode }) {

  //this allows you to navigate programmatically.
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      //replace--Redirect user-----Do NOT keep previous page in browser history     
       router.replace('/Login')
    } else {
      setIsChecking(false)
    }
  }, [router])

  if (isChecking) return null

  return <>{children}</>
}