import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      
      {/* Navigation Bar */}
      <nav className="flex justify-between items-center p-6 max-w-5xl mx-auto">
        <div className="font-bold text-xl text-blue-400">Josh.dev</div>
        <div className="space-x-6 text-sm text-gray-400">
          <Link href="#projects" className="hover:text-white transition">Projects</Link>
          <Link href="#skills" className="hover:text-white transition">Skills</Link>
          <Link href="#contact" className="hover:text-white transition">Contact</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center h-[60vh] px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
          Software Engineer <span className="text-blue-400">&</span> Economist
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-gray-400 mb-8">
          I build automated trading engines, data-driven web applications, and complex APIs. 
          Bridging the gap between economic theory and software architecture.
        </p>
        <div className="space-x-4">
          <Link href="#projects" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition">
            View My Work
          </Link>
          <Link href="#contact" className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition border border-gray-700">
            Get In Touch
          </Link>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="max-w-5xl mx-auto py-20 px-4">
        <h2 className="text-3xl font-bold mb-10 border-b border-gray-800 pb-4">Featured Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Project 1: The Trading Bot */}
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition">
            <h3 className="text-xl font-bold text-blue-400 mb-2">MT5 Algorithmic Trading Engine</h3>
            <p className="text-gray-400 mb-4 text-sm">
              A modular Python bot scanning 8 assets using 4H Market Structure and 5M Liquidity Sweeps. 
              Includes automated risk management, custom Vercel web dashboard, and Telegram integration.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-300">Python</span>
              <span className="text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-300">MetaTrader5</span>
              <span className="text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-300">Next.js</span>
            </div>
          </div>

          {/* Project 2: Web Dashboard */}
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition">
            <h3 className="text-xl font-bold text-blue-400 mb-2">Automated Trade Journal</h3>
            <p className="text-gray-400 mb-4 text-sm">
              A full-stack web application that receives webhooks from trading bots to log trades automatically. 
              Features edge analytics, equity curves, and session tracking.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-300">React</span>
              <span className="text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-300">Vercel</span>
              <span className="text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-300">API Webhooks</span>
            </div>
          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-5xl mx-auto py-20 px-4">
        <h2 className="text-3xl font-bold mb-10 border-b border-gray-800 pb-4">Technical Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h4 className="font-bold text-white mb-2">Languages</h4>
            <p className="text-gray-400 text-sm">Python, TypeScript, SQL</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h4 className="font-bold text-white mb-2">Trading</h4>
            <p className="text-gray-400 text-sm">MT5 API, MQL5, Quant Analysis</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h4 className="font-bold text-white mb-2">Frontend</h4>
            <p className="text-gray-400 text-sm">Next.js, React, Tailwind CSS</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h4 className="font-bold text-white mb-2">Backend</h4>
            <p className="text-gray-400 text-sm">REST APIs, Webhooks, DB Design</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="text-center py-10 border-t border-gray-800 mt-10">
        <h3 className="text-xl font-bold mb-4">Let's build something together.</h3>
        <a href="mailto:eyasuabebe39@gmail.com" className="text-blue-400 hover:underline">
          eyasuabebe39@gmail.com
        </a>
      </footer>

    </main>
  );
}