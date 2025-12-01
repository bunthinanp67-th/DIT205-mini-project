'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export default function PostsPage() {
  const { data: session, status } = useSession()
  const [posts, setPosts] = useState([])

  useEffect(() => {
    async function load() {
      const res = await axios.get('/api/posts')
      setPosts(res.data)
    }
    load()
  }, [])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-mono-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-mono-700 border-t-white rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-mono-950 flex items-center justify-center p-4">
        <div className="bg-mono-900/60 backdrop-blur-xl border border-mono-800/40 p-8 rounded-3xl text-center shadow-2xl shadow-black/50">
          <p className="text-white mb-4 font-medium">กรุณาเข้าสู่ระบบ</p>
          <Link href="/auth/login" className="px-6 py-3 bg-white text-mono-950 rounded-xl font-semibold hover:bg-mono-100 transition-all shadow-lg shadow-white/10">
            เข้าสู่ระบบ
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-mono-950 relative">
      {/* Grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none"></div>
      
      {/* Gradient overlays */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.03)_0%,transparent_50%)] pointer-events-none"></div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-mono-950/90 backdrop-blur-xl border-b border-mono-800/30 shadow-2xl">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-bold text-white tracking-tight">โพสต์</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-mono-400 hidden sm:block">{session.user.email}</span>
            <button 
              onClick={() => signOut({ callbackUrl: '/auth/login' })} 
              className="px-3 py-1.5 text-sm text-mono-300 hover:text-white border border-mono-700/50 rounded-xl hover:border-mono-600 hover:bg-mono-900/50 transition-all backdrop-blur-sm"
            >
              ออก
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="relative max-w-4xl mx-auto px-4 py-8">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-mono-400 text-sm font-medium">{posts.length} โพสต์</p>
          </div>
          <Link 
            href="/posts/create" 
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-mono-950 font-semibold rounded-xl hover:bg-mono-100 transition-all text-sm shadow-lg shadow-white/10 hover:shadow-xl hover:shadow-white/20"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            สร้างโพสต์
          </Link>
        </div>

        {/* Posts */}
        {posts.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-mono-900/60 border border-mono-800/40 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <svg className="w-8 h-8 text-mono-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-mono-400 font-medium">ยังไม่มีโพสต์</p>
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map(p => (
              <Link 
                key={p.id} 
                href={`/posts/${p.id}`}
                className="block bg-mono-900/60 backdrop-blur-xl border border-mono-800/40 p-5 rounded-2xl hover:border-mono-700 hover:bg-mono-900/80 transition-all group shadow-lg shadow-black/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white group-hover:text-mono-200 transition-colors truncate">
                      {p.title}
                    </h3>
                    <p className="text-mono-400/70 text-sm mt-1 line-clamp-2">{p.content}</p>
                    <div className="flex items-center gap-2 mt-3 text-xs text-mono-500">
                      <span>{p.author?.name || 'ไม่ระบุ'}</span>
                      <span>•</span>
                      <span>{new Date(p.createdAt).toLocaleDateString('th-TH')}</span>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-mono-500 group-hover:text-mono-300 transition-colors flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
