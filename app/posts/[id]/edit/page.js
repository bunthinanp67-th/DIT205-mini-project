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
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(139,92,246,0.08)_0%,transparent_50%)] pointer-events-none"></div>

      <div className="relative max-w-2xl mx-auto px-4 py-8">
        {/* Back */}
        <Link href={`/posts/${id}`} className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition-colors mb-6 text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          กลับ
        </Link>

        <div className="bg-dark-purple-900/80 backdrop-blur-sm border border-purple-800/50 rounded-2xl p-6 sm:p-8 shadow-xl shadow-purple-900/20">
          <h2 className="text-xl font-bold text-white mb-6">แก้ไขโพสต์</h2>

          <form onSubmit={save} className="space-y-5">
            <div>
              <label className="block text-purple-300 text-sm mb-2">หัวข้อ</label>
              <input 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                placeholder="หัวข้อโพสต์" 
                className="w-full bg-dark-purple-950 border border-purple-800/50 text-white placeholder-purple-500/50 px-4 py-2.5 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-colors" 
              />
            </div>
            <div>
              <label className="block text-purple-300 text-sm mb-2">เนื้อหา</label>
              <textarea 
                value={content} 
                onChange={e => setContent(e.target.value)} 
                placeholder="เขียนเนื้อหา..." 
                rows={8}
                className="w-full bg-dark-purple-950 border border-purple-800/50 text-white placeholder-purple-500/50 px-4 py-3 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-colors resize-none" 
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button 
                type="submit"
                disabled={loading || !title.trim()}
                className="flex-1 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-lg hover:from-purple-500 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/30"
              >
                {loading ? 'กำลังบันทึก...' : 'บันทึก'}
              </button>
              <button 
                type="button" 
                onClick={() => router.push(`/posts/${id}`)} 
                className="px-6 py-2.5 text-purple-300 border border-purple-800/50 rounded-lg hover:border-purple-700 hover:text-white hover:bg-purple-900/30 transition-colors"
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
