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
    <div className="min-h-screen bg-dark-purple-950 flex items-center justify-center p-4 relative">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(139,92,246,0.15)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.1)_0%,transparent_50%)]"></div>

      <div className="relative w-full max-w-sm">
        {/* Back */}
        <Link href="/" className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition-colors mb-6 text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          กลับ
        </Link>

        <div className="bg-dark-purple-900/80 backdrop-blur-sm border border-purple-800/50 rounded-2xl p-8 shadow-2xl shadow-purple-900/20">
          <h2 className="text-xl font-bold text-white mb-1">สมัครสมาชิก</h2>
          <p className="text-purple-300 text-sm mb-6">สร้างบัญชีใหม่</p>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-purple-300 text-sm mb-2">ชื่อ</label>
              <input 
                value={name} 
                onChange={e => setName(e.target.value)} 
                placeholder="ชื่อของคุณ" 
                className="w-full bg-dark-purple-950 border border-purple-800/50 text-white placeholder-purple-500/50 px-4 py-2.5 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-colors" 
              />
            </div>
            <div>
              <label className="block text-purple-300 text-sm mb-2">อีเมล</label>
              <input 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                type="email"
                placeholder="your@email.com" 
                className="w-full bg-dark-purple-950 border border-purple-800/50 text-white placeholder-purple-500/50 px-4 py-2.5 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-colors" 
              />
            </div>
            <div>
              <label className="block text-purple-300 text-sm mb-2">รหัสผ่าน</label>
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="••••••••" 
                className="w-full bg-dark-purple-950 border border-purple-800/50 text-white placeholder-purple-500/50 px-4 py-2.5 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-colors" 
              />
            </div>
            <button 
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-lg hover:from-purple-500 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2 shadow-lg shadow-purple-500/30"
            >
              {loading ? 'กำลังสมัคร...' : 'สมัครสมาชิก'}
            </button>
          </form>

          <p className="mt-6 text-center text-purple-300 text-sm">
            มีบัญชีอยู่แล้ว?{' '}
            <Link href="/auth/login" className="text-white hover:text-purple-300 transition-colors font-medium">
              เข้าสู่ระบบ
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
