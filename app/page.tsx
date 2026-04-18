import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-gray-100 relative overflow-hidden">
      {/* Neon background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-magenta-500/20 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-linear-to-br from-cyan-400 to-magenta-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/50">
                  <span className="text-white text-xl font-bold">🚀</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-magenta-500 bg-clip-text text-transparent">
                    Brick Strike
                  </h1>
                  <p className="text-gray-400 text-sm">Mobile Game</p>
                </div>
              </div>
              <nav className="hidden md:flex space-x-8">
                <Link href="/" className="text-gray-300 hover:text-cyan-400 transition-colors">Home</Link>
                <Link href="/privacy" className="text-gray-300 hover:text-cyan-400 transition-colors">Privacy Policy</Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <div className="w-24 h-24 bg-linear-to-br from-cyan-400 to-magenta-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/50 mx-auto mb-8 animate-neon-pulse">
                <span className="text-white text-4xl font-bold">🚀</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 to-magenta-500 bg-clip-text text-transparent">
                Brick Strike
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
                The ultimate brick-breaking adventure with stunning neon visuals and addictive gameplay
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <a 
                href="https://play.google.com/store/apps/details?id=com.brickstrike"
                className="px-8 py-4 bg-linear-to-r from-cyan-500 to-magenta-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Download on Google Play
              </a>
              <Link 
                href="/privacy"
                className="px-8 py-4 border border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition-all duration-300"
              >
                Privacy Policy
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-cyan-400 text-2xl">🎮</span>
                </div>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">Addictive Gameplay</h3>
                <p className="text-gray-400">Classic brick-breaking action with modern twists and power-ups</p>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
                <div className="w-12 h-12 bg-magenta-500/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-magenta-400 text-2xl">✨</span>
                </div>
                <h3 className="text-xl font-bold text-magenta-400 mb-2">Neon Graphics</h3>
                <p className="text-gray-400">Stunning visual effects with cyberpunk-inspired neon aesthetics</p>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-cyan-400 text-2xl">🏆</span>
                </div>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">Competitive</h3>
                <p className="text-gray-400">Challenge yourself with high scores and achievements</p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800 bg-black/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-linear-to-br from-cyan-400 to-magenta-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">🚀</span>
                </div>
                <span className="text-gray-400">© 2026 Brick Strike. All rights reserved.</span>
              </div>
              <div className="flex space-x-6">
                <Link href="/privacy" className="text-gray-400 hover:text-cyan-400 transition-colors">Privacy Policy</Link>
                <a href="mailto:limnersapp@gmail.com" className="text-gray-400 hover:text-cyan-400 transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
