'use client'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export default function Header() {
  const { data: session } = useSession()
  return (
    <header className="bg-dark-purple-950/80 backdrop-blur-md border-b border-dark-purple-800/50 shadow-lg sticky top-0 z-50">
      <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
        <h2 className="text-lg font-bold">
          <Link href="/" className="text-white hover:text-purple-300 transition-colors">
            MyApp
          </Link>
        </h2>
        <div>
          {session ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-purple-300 hidden sm:block">{session.user.email}</span>
              <button 
                onClick={()=>signOut({ callbackUrl: '/auth/login' })} 
                className="px-4 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 rounded-lg transition-colors text-sm font-medium"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link href="/auth/login" className="text-purple-300 hover:text-white transition-colors font-medium">Login</Link>
              <Link href="/auth/signup" className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors text-sm font-medium">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
