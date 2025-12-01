'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import Link from 'next/link'

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  async function onSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.post('/api/auth/signup', { name, email, password })
      router.push('/auth/login')
    } catch (err) {
      setError(err?.response?.data?.error || 'เกิดข้อผิดพลาด')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-mono-950 flex items-center justify-center p-4 relative">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.05)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.03)_0%,transparent_50%)]"></div>

      <div className="relative w-full max-w-sm">
        {/* Back */}
        <Link href="/" className="inline-flex items-center gap-2 text-mono-400 hover:text-white transition-colors mb-6 text-sm font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          กลับ
        </Link>

        <div className="bg-mono-900/60 backdrop-blur-xl border border-mono-800/40 rounded-3xl p-8 shadow-2xl shadow-black/50">
          <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">สมัครสมาชิก</h2>
          <p className="text-mono-400 text-sm mb-6 font-medium">สร้างบัญชีใหม่</p>

          {error && (
            <div className="mb-4 p-3 bg-mono-800/50 border border-mono-700/50 rounded-xl text-mono-200 text-sm backdrop-blur-sm">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-mono-300 text-sm mb-2 font-medium">ชื่อ</label>
              <input 
                value={name} 
                onChange={e => setName(e.target.value)} 
                placeholder="ชื่อของคุณ" 
                className="w-full bg-mono-950/50 border border-mono-800/50 text-white placeholder-mono-600 px-4 py-3 rounded-xl focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all backdrop-blur-sm" 
              />
            </div>
            <div>
              <label className="block text-mono-300 text-sm mb-2 font-medium">อีเมล</label>
              <input 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                type="email"
                placeholder="your@email.com" 
                className="w-full bg-mono-950/50 border border-mono-800/50 text-white placeholder-mono-600 px-4 py-3 rounded-xl focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all backdrop-blur-sm" 
              />
            </div>
            <div>
              <label className="block text-mono-300 text-sm mb-2 font-medium">รหัสผ่าน</label>
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="••••••••" 
                className="w-full bg-mono-950/50 border border-mono-800/50 text-white placeholder-mono-600 px-4 py-3 rounded-xl focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all backdrop-blur-sm" 
              />
            </div>
            <button 
              disabled={loading}
              className="w-full py-3.5 bg-white text-mono-950 font-semibold rounded-xl hover:bg-mono-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2 shadow-lg shadow-white/10 hover:shadow-xl hover:shadow-white/20"
            >
              {loading ? 'กำลังสมัคร...' : 'สมัครสมาชิก'}
            </button>
          </form>

          <p className="mt-6 text-center text-mono-400 text-sm">
            มีบัญชีอยู่แล้ว?{' '}
            <Link href="/auth/login" className="text-white hover:text-mono-300 transition-colors font-semibold">
              เข้าสู่ระบบ
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
