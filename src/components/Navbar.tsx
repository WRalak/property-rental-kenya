'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useSession, signIn, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Menu, X, Home, Search, User, LogOut, Plus, Bell, Heart, CreditCard, MessageSquare, Brain, Users } from 'lucide-react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { data: session } = useSession()

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="bg-white shadow-lg border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="text-2xl font-bold" style={{ color: '#25671E' }}>
              🏠 KenyaRentals
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {/* Main Navigation */}
            <div className="flex items-center space-x-1">
              <Link
                href="/properties"
                className="text-gray-700 hover:text-[#25671E] px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
              >
                <Home className="h-4 w-4 mr-2" />
                Properties
              </Link>
              
              <Link
                href="/agents"
                className="text-gray-700 hover:text-[#25671E] px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
              >
                <Users className="h-4 w-4 mr-2" />
                Agents
              </Link>
              
              <Link
                href="/agents/become-agent"
                className="bg-[#25671E] text-white hover:bg-[#1a4f14] px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
              >
                <User className="h-4 w-4 mr-2" />
                Become an Agent
              </Link>
              
              <Link
                href="/ai"
                className="text-gray-700 hover:text-[#25671E] px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
              >
                <Brain className="h-4 w-4 mr-2" />
                AI Tools
              </Link>
            </div>

            {/* Divider */}
            <div className="h-6 w-px bg-gray-300 mx-2"></div>

            {/* User Actions */}
            {session ? (
              <div className="flex items-center space-x-1">
                <Link
                  href="/dashboard"
                  className="text-gray-700 hover:text-[#25671E] px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                >
                  <Home className="h-4 w-4 mr-2" />
                  Dashboard
                </Link>
                
                <Link
                  href="/messages"
                  className="text-gray-700 hover:text-[#25671E] px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center relative"
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Messages
                  <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                </Link>
                
                <Link
                  href="/favorites"
                  className="text-gray-700 hover:text-[#25671E] px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Favorites
                </Link>
                
                {(session?.user as any)?.role === 'AGENT' && (
                  <Link
                    href="/properties/new"
                    className="bg-[#25671E] text-white hover:bg-[#1a4f14] px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    List Property
                  </Link>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  href="/auth/signin"
                  className="text-gray-700 hover:text-[#25671E] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/signup"
                  className="bg-[#25671E] text-white hover:bg-[#1a4f14] px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Main Navigation */}
              <div className="space-y-1">
                <Link
                  href="/properties"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50 flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  <Home className="h-4 w-4 mr-2" />
                  Properties
                </Link>
                
                <Link
                  href="/agents"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50 flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  <Users className="h-4 w-4 mr-2" />
                  Agents
                </Link>
                
                <Link
                  href="/agents/become-agent"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50 flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  <User className="h-4 w-4 mr-2" />
                  Become an Agent
                </Link>
                
                <Link
                  href="/ai"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50 flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  <Brain className="h-4 w-4 mr-2" />
                  AI Tools
                </Link>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 my-2"></div>

              {/* User Actions */}
              {session ? (
                <>
                  <Link
                    href="/dashboard"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50 flex items-center"
                    onClick={() => setIsOpen(false)}
                  >
                    <Home className="h-4 w-4 mr-2" />
                    Dashboard
                  </Link>
                  
                  <Link
                    href="/messages"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50 flex items-center relative"
                    onClick={() => setIsOpen(false)}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Messages
                    <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                  </Link>
                  
                  <Link
                    href="/favorites"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50 flex items-center"
                    onClick={() => setIsOpen(false)}
                  >
                    <Heart className="h-4 w-4 mr-2" />
                    Favorites
                  </Link>
                  
                  {(session?.user as any)?.role === 'AGENT' && (
                    <Link
                      href="/properties/new"
                      className="block bg-[#25671E] text-white hover:bg-[#1a4f14] px-3 py-2 rounded-md text-base font-medium mt-2"
                      onClick={() => setIsOpen(false)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      List Property
                    </Link>
                  )}
                  
                  {/* Other Links */}
                  <div className="border-t border-gray-200 my-2"></div>
                  
                  <Link
                    href="/about"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50"
                    onClick={() => setIsOpen(false)}
                  >
                    About
                  </Link>
                  
                  <Link
                    href="/contact"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50"
                    onClick={() => setIsOpen(false)}
                  >
                    Contact
                  </Link>
                  
                  <Link
                    href="/payments"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50 flex items-center"
                    onClick={() => setIsOpen(false)}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Payments
                  </Link>
                  
                  {/* Sign Out */}
                  <div className="pt-4 border-t">
                    <Button
                      variant="ghost"
                      className="w-full justify-start px-3 py-2 text-gray-700 hover:text-[#25671E]"
                      onClick={() => {
                        signOut()
                        setIsOpen(false)
                      }}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <Link
                    href="/about"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50"
                    onClick={() => setIsOpen(false)}
                  >
                    About
                  </Link>
                  
                  <Link
                    href="/contact"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#25671E] hover:bg-gray-50"
                    onClick={() => setIsOpen(false)}
                  >
                    Contact
                  </Link>
                  
                  <div className="pt-4 border-t">
                    <Link
                      href="/auth/signin"
                      className="block bg-[#25671E] text-white hover:bg-[#1a4f14] px-3 py-2 rounded-md text-base font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      Sign In
                    </Link>
                    
                    <Link
                      href="/auth/signup"
                      className="block text-gray-700 hover:text-[#25671E] px-3 py-2 rounded-md text-base font-medium mt-2"
                      onClick={() => setIsOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
