'use client'

import dynamic from 'next/dynamic'

const NavbarClient = dynamic(() => import('./Navbar').then(mod => ({ default: mod.Navbar })), {
  ssr: false,
  loading: () => <div className="h-16 bg-white border-b"></div>
})

export function NavbarWrapper() {
  return <NavbarClient />
}
