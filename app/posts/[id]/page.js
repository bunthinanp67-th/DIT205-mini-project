'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

export default function PostDetail({ params }) {
  const { id } = params || {}
  const [post, setPost] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const router = useRouter()
  const { data: session } = useSession()

  useEffect(() => {
    if (!id) return
    axios.get(`/api/posts/${id}`).then(r => setPost(r.data))
  }, [id])

  async function remove() {
    if (!confirm('ลบโพสต์นี้?')) return
    setDeleting(true)
    await axios.delete(`/api/posts/${id}`)
    router.push('/posts')
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-mono-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-mono-700 border-t-white rounded-full animate-spin"></div>
      </div>
    )
  }

  const isOwner = session?.user?.id && session.user.id === String(post.authorId)

  return (
    <div className="min-h-screen bg-mono-950 relative">
      {/* Grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none"></div>
      
      {/* Gradient overlays */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.03)_0%,transparent_50%)] pointer-events-none"></div>

      <div className="relative max-w-3xl mx-auto px-4 py-8">
        {/* Back */}
        <Link href="/posts" className="inline-flex items-center gap-2 text-mono-400 hover:text-white transition-colors mb-6 text-sm font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          กลับ
        </Link>

        <article className="bg-mono-900/60 backdrop-blur-xl border border-mono-800/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/50">
          {/* Meta */}
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-mono-800/50">
            <div className="w-12 h-12 bg-gradient-to-br from-white to-mono-400 rounded-full flex items-center justify-center text-mono-950 font-semibold shadow-lg shadow-white/10 ring-1 ring-white/20">
              {(post.author?.name || 'U').charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-white font-semibold">{post.author?.name || 'ไม่ระบุ'}</p>
              <p className="text-mono-400 text-sm">
                {new Date(post.createdAt).toLocaleDateString('th-TH', { 
                  day: 'numeric', month: 'long', year: 'numeric'
                })}
              </p>
            </div>
          </div>

          {/* Content */}
          <h1 className="text-3xl font-bold text-white mb-4 tracking-tight">{post.title}</h1>
          <p className="text-mono-200 leading-relaxed whitespace-pre-wrap">{post.content}</p>

          {/* Actions */}
          {isOwner && (
            <div className="flex gap-3 mt-8 pt-6 border-t border-mono-800/50">
              <button 
                onClick={() => router.push(`/posts/${id}/edit`)} 
                className="px-4 py-2 text-sm text-mono-300 border border-mono-700/50 rounded-xl hover:border-mono-600 hover:text-white hover:bg-mono-900/50 transition-all backdrop-blur-sm"
              >
                แก้ไข
              </button>
              <button 
                onClick={remove} 
                disabled={deleting}
                className="px-4 py-2 text-sm text-mono-300 border border-mono-700/50 rounded-xl hover:bg-mono-800/50 transition-all disabled:opacity-50 backdrop-blur-sm"
              >
                {deleting ? 'กำลังลบ...' : 'ลบ'}
              </button>
            </div>
          )}
        </article>
      </div>
    </div>
  )
}
