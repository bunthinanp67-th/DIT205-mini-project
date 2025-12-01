import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-mono-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.05)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.03)_0%,transparent_50%)]"></div>

      <div className="relative w-full max-w-md">
        {/* Main card */}
        <div className="bg-mono-900/60 backdrop-blur-xl border border-mono-800/40 rounded-3xl p-8 shadow-2xl shadow-black/50">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-white to-mono-400 rounded-2xl flex items-center justify-center shadow-2xl shadow-white/10 ring-1 ring-white/20">
              <svg className="w-9 h-9 text-mono-950" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-white text-center mb-2 tracking-tight">
            DIT205
          </h1>
          <p className="text-mono-400 text-center text-sm mb-8 font-medium">
            CURD + authentication
          </p>
          
          
          {/* Buttons */}
          <div className="space-y-3">
            <Link 
              href="/auth/login" 
              className="block w-full py-3.5 bg-white text-mono-950 font-semibold rounded-xl text-center hover:bg-mono-100 transition-all shadow-lg shadow-white/10 hover:shadow-xl hover:shadow-white/20"
            >
              เข้าสู่ระบบ
            </Link>
            <Link 
              href="/auth/signup" 
              className="block w-full py-3.5 bg-transparent text-white font-medium rounded-xl text-center border-2 border-mono-700 hover:bg-mono-900/50 hover:border-mono-600 transition-all backdrop-blur-sm"
            >
              สมัครสมาชิก
            </Link>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-mono-800/50"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-mono-900/60 px-3 text-mono-500 backdrop-blur-sm">หรือ</span>
            </div>
          </div>

          <Link 
            href="/posts" 
            className="flex items-center justify-center gap-2 w-full py-3 text-mono-300 font-medium rounded-xl text-center hover:text-white transition-colors hover:bg-mono-900/50 backdrop-blur-sm"
          >
            ดูโพสต์ทั้งหมด
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        
        {/* Footer */}
        <p className="text-center text-mono-500/60 text-xs mt-6 font-medium">
          Next.js 15 • NextAuth • Prisma • Tailwind
        </p>
      </div>
    </main>
  )
}
