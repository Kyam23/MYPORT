'use client'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      {/* SECTION 1: Hero Contact */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-emerald-500 via-teal-500 to-blue-500 text-white pt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 bg-gradient-to-r from-white via-emerald-100 to-teal-100 bg-clip-text text-transparent drop-shadow-2xl">
              GET IN TOUCH
            </h1>
            <p className="text-2xl md:text-3xl mb-12 text-emerald-100 max-w-3xl mx-auto leading-relaxed">
              Ready to start your next project? I'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="#contact-form" className="px-12 py-6 bg-white text-emerald-600 font-bold text-xl rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-500">
                SEND MESSAGE
              </a>
              <a href="#contact-info" className="px-12 py-6 border-4 border-white text-white font-bold text-xl rounded-3xl hover:bg-white hover:text-emerald-600 transition-all duration-500">
                VIEW INFO
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Contact Form */}
      <section id="contact-form" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-24">Send Me a Message</h2>
          
          {submitted ? (
            <div className="max-w-2xl mx-auto text-center py-20">
              <div className="text-8xl mb-8">✅</div>
              <h3 className="text-4xl font-bold text-emerald-600 mb-6">Message Sent!</h3>
              <p className="text-xl text-gray-600 mb-8">Thanks for reaching out! I'll get back to you within 32 hours.</p>
              <a href="#contact-form" className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-3xl hover:shadow-xl transition-all duration-300">
                Send Another
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto grid gap-8">
              <div>
                <label className="block text-xl font-semibold text-gray-900 mb-4">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-6 text-xl border-2 border-gray-200 rounded-3xl focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all duration-300 shadow-lg hover:shadow-xl"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label className="block text-xl font-semibold text-gray-900 mb-4">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-6 text-xl border-2 border-gray-200 rounded-3xl focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all duration-300 shadow-lg hover:shadow-xl"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label className="block text-xl font-semibold text-gray-900 mb-4">Message</label>
                <textarea
                  name="message"
                  rows={8}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-6 text-xl border-2 border-gray-200 rounded-3xl focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all duration-300 shadow-lg hover:shadow-xl resize-vertical"
                  placeholder="Tell me about your project..."
                />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 text-white py-8 px-12 text-2xl font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-500"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 3: Contact Info */}
      <section id="contact-info" className="py-32 bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-center mb-24 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Contact Information
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Email */}
            <div className="group text-center p-12 bg-white/10 backdrop-blur-xl rounded-3xl hover:bg-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500">📧</div>
              <h3 className="text-2xl font-bold mb-4">Email</h3>
              <p className="text-xl mb-4 text-emerald-300">apriljhondeatras@gmail.com</p>
              <a href="mailto:hello@yourname.com" className="text-lg font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">
                Send Email →
              </a>
            </div>
            
            {/* Phone */}
            <div className="group text-center p-12 bg-white/10 backdrop-blur-xl rounded-3xl hover:bg-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500">📱</div>
              <h3 className="text-2xl font-bold mb-4">Phone</h3>
              <p className="text-xl mb-4 text-emerald-300">0993-308-9981</p>
              <a href="tel:+15551234567" className="text-lg font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">
                Call Now →
              </a>
            </div>
            
          {/* Location */}
            <div className="group text-center p-12 bg-white/10 backdrop-blur-xl rounded-3xl hover:bg-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
            <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500">📍</div>
            <h3 className="text-2xl font-bold mb-4">Location</h3>
            <p className="text-xl mb-4 text-emerald-300">Buagsong, Cordova, Cebu</p>
  
          {/* Updated link to Google Maps */}
            <a href="https://www.google.com/maps?q=Buagsong,Cordova,Cebu" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">
            View on Map →
            </a>
          </div>
          </div>
        </div>
      </section>
    </>
  )
}