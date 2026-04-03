export default function Home() {
  return (
    <>
      {/* SECTION 1: Hero */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 text-white pt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent drop-shadow-2xl">
              Hi I'm April Jhon E. de Atras
            </h1>
            <p className="text-2xl md:text-3xl lg:text-4xl mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              A student at cordova public college that is currently learning web development.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="/projects" className="px-12 py-6 bg-white text-blue-600 font-bold text-xl rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-500">
                VIEW PROJECTS
              </a>
              <a href="/about" className="px-12 py-6 border-4 border-white text-white font-bold text-xl rounded-3xl hover:bg-white hover:text-blue-600 transition-all duration-500">
                ABOUT ME
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Featured Work */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-24">Featured Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "E-Commerce Platform", tech: "React • Next.js • Stripe", color: "from-blue-500" },
              { title: "Dashboard Analytics", tech: "React • Chart.js • Tailwind", color: "from-purple-500" },
              { title: "Task Manager App", tech: "Next.js • Firebase • TypeScript", color: "from-emerald-500" }
            ].map((project, index) => (
              <a key={index} href="/projects" className="group">
                <div className={`h-80 rounded-3xl p-8 bg-gradient-to-br ${project.color} to-slate-200 text-white shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-4 group-hover:scale-105`}>
                  <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                  <p className="text-blue-100 mb-6 opacity-90">{project.tech}</p>
                  <div className="w-full h-1 bg-white/30 rounded-full group-hover:bg-white transition-all duration-500"></div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Stats & CTA */}
      <section className="py-32 bg-gradient-to-r from-slate-900 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Ready to Build Something Great?
              </h2>
              <div className="grid md:grid-cols-2 gap-8 text-4xl">
                <div className="text-center p-8 bg-white/10 rounded-3xl backdrop-blur-sm">
                  <div className="text-6xl font-black text-blue-400 mb-4">50+</div>
                  <div className="text-xl font-semibold text-white/80">Projects</div>
                </div>
                <div className="text-center p-8 bg-white/10 rounded-3xl backdrop-blur-sm">
                  <div className="text-6xl font-black text-purple-400 mb-4">5+</div>
                  <div className="text-xl font-semibold text-white/80">Years Exp</div>
                </div>
              </div>
            </div>
            <div>
              <a href="/contact" className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 px-8 text-2xl font-bold rounded-3xl text-center hover:shadow-2xl hover:scale-105 transition-all duration-500 shadow-xl">
                START PROJECT
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}