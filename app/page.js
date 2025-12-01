import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-purple-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.15)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.1)_0%,transparent_50%)]"></div>

      <div className="relative w-full max-w-md">
        {/* Main card */}
        <div className="bg-dark-purple-900/80 backdrop-blur-sm border border-purple-800/50 rounded-2xl p-8 shadow-2xl shadow-purple-900/20">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-white text-center mb-2 tracking-tight">
            DIT205
          </h1>
          <p className="text-purple-300 text-center text-sm mb-8">
            mini project
          </p>
          
          
          {/* Buttons */}
          <div className="space-y-3">
            <Link 
              href="/auth/login" 
              className="block w-full py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-lg text-center hover:from-purple-500 hover:to-purple-600 transition-all shadow-lg shadow-purple-500/30"
            >
              เข้าสู่ระบบ
            </Link>
            <Link 
              href="/auth/signup" 
              className="block w-full py-3 bg-transparent text-white font-medium rounded-lg text-center border border-purple-700 hover:bg-purple-900/50 hover:border-purple-600 transition-colors"
            >
              สมัครสมาชิก
            </Link>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-purple-800/50"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-dark-purple-900 px-3 text-purple-400">หรือ</span>
            </div>
          </div>

          <Link 
            href="/posts" 
            className="flex items-center justify-center gap-2 w-full py-3 text-purple-300 font-medium rounded-lg text-center hover:text-white transition-colors hover:bg-purple-900/30"
          >
            ดูโพสต์ทั้งหมด
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        
        {/* Footer */}
        <p className="text-center text-purple-400/60 text-xs mt-6">
          Next.js 15 • NextAuth • Prisma • Tailwind
        </p>
      </div>
    </main>
  )
}
