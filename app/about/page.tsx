export default function About() {
  return (
    <>
      {/* SECTION 1: Introduction */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white pt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-6xl lg:text-7xl font-black mb-8">About Me</h1>
              <p className="text-2xl text-blue-100 mb-8 leading-relaxed">
                I want to be a web developer one day but for now i just want to learn and improve my skills to become a better developer one day.
              </p>
              <div className="grid grid-cols-2 gap-6 text-xl">
                <div className="space-y-2 p-6 bg-white/20 rounded-2xl backdrop-blur-sm">
                  <div className="text-3xl font-bold text-yellow-400">React</div>
                  <div className="text-blue-100">Medium rare</div>
                </div>
                <div className="space-y-2 p-6 bg-white/20 rounded-2xl backdrop-blur-sm">
                  <div className="text-3xl font-bold text-emerald-400">Node.js</div>
                  <div className="text-blue-100">Medium rare</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-96 h-96 bg-white/20 rounded-full absolute -top-20 -right-20 blur-3xl"></div>
              <div className="relative z-10 bg-white/10 backdrop-blur-xl rounded-3xl p-12 shadow-2xl">
                <div className="text-8xl mb-8">👨‍💻</div>
                <h3 className="text-3xl font-bold mb-4">April Jhon</h3>
                <p className="text-xl text-blue-100">Junior Developer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Skills */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-24">Skills & Expertise</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { title: "Frontend", icon: "⚛️", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
              { title: "Backend", icon: "🔧", skills: ["Node.js", "Express", "MongoDB", "PostgreSQL"] },
              { title: "Tools", icon: "🛠️", skills: ["Git", "Docker", "Vercel", "Figma"] }
            ].map((category, index) => (
              <div key={index} className="text-center group">
                <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl flex items-center justify-center text-4xl shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  {category.icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">{category.title}</h3>
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill} className="px-6 py-3 bg-gray-100 hover:bg-blue-50 text-gray-800 font-semibold rounded-2xl transition-all duration-300 cursor-pointer group-hover:translate-x-2">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Timeline */}
      <section className="py-32 bg-gradient-to-r from-slate-900 to-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center mb-24 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Experience Timeline
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500"></div>
            {[
              { year: "2024", role: "High Developer", company: "darom tech", desc: "Leading frontend team" },
              { year: "2022", role: "Meduim Stack Dev", company: "jefel tech", desc: "Built 10+ projects" },
              { year: "2020", role: "Small Developer", company: "akong tech", desc: "Learned React & Node" }
            ].map((exp, index) => (
              <div key={index} className={`flex items-center mb-24 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                <div className="w-1/2 pr-8 text-right">
                  <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105">
                    <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                    <p className="text-blue-300 mb-4">{exp.company}</p>
                    <p className="text-lg">{exp.desc}</p>
                  </div>
                </div>
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl font-bold shadow-2xl absolute left-1/2 transform -translate-x-1/2 -translate-y-12 z-10">
                  {exp.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}