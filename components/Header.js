'use client'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export default function Header() {
  const { data: session } = useSession()
  return (
    <header className="bg-mono-950/90 backdrop-blur-xl border-b border-mono-800/30 shadow-2xl sticky top-0 z-50">
      <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
        <h2 className="text-lg font-bold tracking-tight">
          <Link href="/" className="text-white hover:text-mono-300 transition-colors">
            MyApp
          </Link>
        </h2>
        <div>
          {session ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-mono-400 hidden sm:block">{session.user.email}</span>
              <button 
                onClick={()=>signOut({ callbackUrl: '/auth/login' })} 
                className="px-4 py-1.5 bg-mono-900/50 hover:bg-mono-800 text-mono-200 border border-mono-700/50 rounded-lg transition-all text-sm font-medium backdrop-blur-sm"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link href="/auth/login" className="text-mono-400 hover:text-white transition-colors font-medium">Login</Link>
              <Link href="/auth/signup" className="px-3 py-1.5 bg-white hover:bg-mono-100 text-mono-950 rounded-lg transition-all text-sm font-medium shadow-lg">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
