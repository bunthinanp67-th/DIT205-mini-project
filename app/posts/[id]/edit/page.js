'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

export default function EditPage({ params }) {
  const { id } = params || {}
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const router = useRouter()
  const { data: session, status } = useSession()

  useEffect(() => {
    if (!id) return
    axios.get(`/api/posts/${id}`).then(r => {
      setTitle(r.data.title)
      setContent(r.data.content || '')
      setFetching(false)
    })
  }, [id])

  async function save(e) {
    e.preventDefault()
    setLoading(true)
    await axios.put(`/api/posts/${id}`, { title, content })
    router.push(`/posts/${id}`)
  }

  if (status === 'loading' || fetching) {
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
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.03)_0%,transparent_50%)] pointer-events-none"></div>

      <div className="relative max-w-2xl mx-auto px-4 py-8">
        {/* Back */}
        <Link href={`/posts/${id}`} className="inline-flex items-center gap-2 text-mono-400 hover:text-white transition-colors mb-6 text-sm font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          กลับ
        </Link>

        <div className="bg-mono-900/60 backdrop-blur-xl border border-mono-800/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/50">
          <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">แก้ไขโพสต์</h2>

          <form onSubmit={save} className="space-y-5">
            <div>
              <label className="block text-mono-300 text-sm mb-2 font-medium">หัวข้อ</label>
              <input 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                placeholder="หัวข้อโพสต์" 
                className="w-full bg-mono-950/50 border border-mono-800/50 text-white placeholder-mono-600 px-4 py-3 rounded-xl focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all backdrop-blur-sm" 
              />
            </div>
            <div>
              <label className="block text-mono-300 text-sm mb-2 font-medium">เนื้อหา</label>
              <textarea 
                value={content} 
                onChange={e => setContent(e.target.value)} 
                placeholder="เขียนเนื้อหา..." 
                rows={8}
                className="w-full bg-mono-950/50 border border-mono-800/50 text-white placeholder-mono-600 px-4 py-3 rounded-xl focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all resize-none backdrop-blur-sm" 
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button 
                type="submit"
                disabled={loading || !title.trim()}
                className="flex-1 py-3.5 bg-white text-mono-950 font-semibold rounded-xl hover:bg-mono-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-white/10 hover:shadow-xl hover:shadow-white/20"
              >
                {loading ? 'กำลังบันทึก...' : 'บันทึก'}
              </button>
              <button 
                type="button" 
                onClick={() => router.push(`/posts/${id}`)} 
                className="px-6 py-3.5 text-mono-300 border border-mono-700/50 rounded-xl hover:border-mono-600 hover:text-white hover:bg-mono-900/50 transition-all backdrop-blur-sm"
              >
                ยกเลิก
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
