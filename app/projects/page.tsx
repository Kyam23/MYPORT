export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Marketplace",
      subtitle: "Full-stack shopping platform",
      description: "Complete e-commerce solution with cart, payments, admin dashboard and real-time inventory management.",
      tech: ["React", "Next.js", "Stripe", "Tailwind", "Prisma"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&crop=entropy",
      live: "#",
      github: "#",
      gradient: "from-rose-500 to-pink-500"
    },
    {
      id: 2,
      title: "Analytics Dashboard",
      subtitle: "Real-time data visualization",
      description: "Interactive dashboard with 20+ charts, drag & drop widgets, dark mode and real-time data updates.",
      tech: ["React", "Chart.js", "Framer Motion", "Tailwind", "Zustand"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop&crop=entropy",
      live: "#",
      github: "#",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      id: 3,
      title: "TaskFlow Pro",
      subtitle: "Collaborative project management",
      description: "Advanced task manager with teams, real-time collaboration, kanban boards and AI-powered insights.",
      tech: ["Next.js", "Socket.io", "Supabase", "TypeScript", "React Hook Form"],
      image: "https://images.unsplash.com/photo-1506784367992-0f77862aeb9b?w=800&h=500&fit=crop&crop=entropy",
      live: "#",
      github: "#",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      id: 4,
      title: "Portfolio 2024",
      subtitle: "This very website",
      description: "Modern multi-page portfolio built with Next.js 14 App Router, featuring smooth animations and glassmorphism design.",
      tech: ["Next.js 14", "Tailwind CSS", "TypeScript", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1516321310764-9f3c9619d7d7?w=800&h=500&fit=crop&crop=entropy",
      live: "https://your-portfolio.com",
      github: "https://github.com/yourusername/portfolio",
      gradient: "from-purple-500 to-violet-500"
    },
    {
      id: 5,
      title: "ChatSphere",
      subtitle: "Real-time messaging app",
      description: "Modern chat application with voice messages, file sharing, end-to-end encryption and group chats.",
      tech: ["React", "Node.js", "Socket.io", "MongoDB", "WebRTC"],
      image: "https://images.unsplash.com/photo-1611593736516-fb78c27b6ce7?w=800&h=500&fit=crop&crop=entropy",
      live: "#",
      github: "#",
      gradient: "from-orange-500 to-red-500"
    }
  ]

  return (
    <>
      {/* SECTION 1: Hero Projects */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-rose-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
          </div>
          
          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent drop-shadow-2xl">
              MY PROJECTS
            </h1>
            <p className="text-2xl md:text-3xl mb-12 text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Freely to explore my inangkon nga projects, i have project but i dont know how to show it. hehe!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="#featured" className="px-12 py-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-xl rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-500 backdrop-blur-sm">
                VIEW PROJECTS
              </a>
              <a href="#all-projects" className="px-12 py-6 border-4 border-white/50 text-white font-bold text-xl rounded-3xl hover:bg-white/10 hover:border-white transition-all duration-500 backdrop-blur-sm">
                ALL WORK
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Featured Projects (3 Projects) */}
      <section id="featured" className="py-32 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              My most popular and complex projects that demonstrate full-stack capabilities
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project) => (
              <div 
                key={project.id}
                className="group relative overflow-hidden rounded-4xl shadow-2xl hover:shadow-3xl transition-all duration-700 hover:-translate-y-6 bg-white"
              >
                {/* Project Image */}
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-95 transition-opacity duration-700 flex items-end p-8`}>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                      <p className="text-white/90 mb-4">{project.subtitle}</p>
                    </div>
                  </div>
                </div>
                
                {/* Project Details */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">{project.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 rounded-full text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <a 
                      href={project.live}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-2xl font-bold text-center hover:shadow-xl hover:scale-105 transition-all duration-300 shadow-lg"
                    >
                      Live Demo
                    </a>
                    <a 
                      href={project.github}
                      className="p-4 bg-gray-100 hover:bg-gray-200 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.058-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.176 2.873.171 3.176.768.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: All Projects Grid (5 Projects) */}
      <section id="all-projects" className="py-32 bg-gradient-to-r from-gray-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Complete Portfolio
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Every project tells a story of challenges overcome and innovative solutions delivered
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id}
                className={`group p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 cursor-pointer ${
                  project.id % 2 === 0 ? 'bg-white/10 backdrop-blur-xl hover:bg-white/20' : 'bg-slate-800/50 hover:bg-slate-700/70'
                }`}
              >
                {/* Project Thumbnail */}
                <div className="relative mb-6 overflow-hidden rounded-2xl h-48">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t opacity-0 group-hover:opacity-90 transition-opacity duration-500 ${project.gradient}`}></div>
                </div>
                
                {/* Project Info */}
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-slate-200 transition-colors">{project.title}</h3>
                  <p className="text-slate-400 mb-4 leading-relaxed">{project.description}</p>
                  
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full hover:bg-white/30 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-slate-400 mb-6">
                    <span>⭐ 4.9 (127)</span>
                    <span>📅 2024</span>
                  </div>
                  
                  {/* Action Links */}
                  <div className="flex gap-4 pt-4 border-t border-white/20">
                    <a href={project.live} className="flex-1 text-emerald-400 font-semibold hover:text-emerald-300 transition-colors">
                      Live Demo →
                    </a>
                    <a href={project.github} className="p-2 hover:bg-white/20 rounded-xl transition-all duration-300">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.058-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.176 2.873.171 3.176.768.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}