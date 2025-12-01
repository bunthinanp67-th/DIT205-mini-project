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
      <div className="min-h-screen bg-dark-purple-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-700 border-t-purple-400 rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-dark-purple-950 flex items-center justify-center p-4">
        <div className="bg-dark-purple-900/80 backdrop-blur-sm border border-purple-800/50 p-8 rounded-2xl text-center shadow-xl shadow-purple-900/20">
          <p className="text-white mb-4">กรุณาเข้าสู่ระบบ</p>
          <Link href="/auth/login" className="px-6 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-medium hover:from-purple-500 hover:to-purple-600 transition-all shadow-lg shadow-purple-500/30">
            เข้าสู่ระบบ
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-purple-950 relative">
      {/* Grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none"></div>
      
      {/* Gradient overlays */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.08)_0%,transparent_50%)] pointer-events-none"></div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-dark-purple-950/80 backdrop-blur-md border-b border-purple-800/50 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-bold text-white">โพสต์</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-purple-300 hidden sm:block">{session.user.email}</span>
            <button 
              onClick={() => signOut({ callbackUrl: '/auth/login' })} 
              className="px-3 py-1.5 text-sm text-purple-300 hover:text-white border border-purple-800/50 rounded-lg hover:border-purple-700 hover:bg-purple-900/30 transition-colors"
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
            <p className="text-purple-300 text-sm">{posts.length} โพสต์</p>
          </div>
          <Link 
            href="/posts/create" 
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-medium rounded-lg hover:from-purple-500 hover:to-purple-600 transition-all text-sm shadow-lg shadow-purple-500/30"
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
            <div className="w-16 h-16 bg-dark-purple-900 border border-purple-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-purple-300">ยังไม่มีโพสต์</p>
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map(p => (
              <Link 
                key={p.id} 
                href={`/posts/${p.id}`}
                className="block bg-dark-purple-900/80 backdrop-blur-sm border border-purple-800/50 p-5 rounded-xl hover:border-purple-700 hover:bg-dark-purple-900 transition-all group shadow-lg shadow-purple-900/10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white group-hover:text-purple-200 transition-colors truncate">
                      {p.title}
                    </h3>
                    <p className="text-purple-300/70 text-sm mt-1 line-clamp-2">{p.content}</p>
                    <div className="flex items-center gap-2 mt-3 text-xs text-purple-400/60">
                      <span>{p.author?.name || 'ไม่ระบุ'}</span>
                      <span>•</span>
                      <span>{new Date(p.createdAt).toLocaleDateString('th-TH')}</span>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-purple-500 group-hover:text-purple-400 transition-colors flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
