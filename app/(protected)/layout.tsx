'use client'
import Protectedhome from "../Components/Protectedhome"
import Navbar from '../Components/Navbar'

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <Protectedhome>
     <Navbar />
    {children}
    </Protectedhome>
}