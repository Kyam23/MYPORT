export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Let's Create Something Amazing
        </h3>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          © 2026 April Jhon E. de Atras. Built with Next.js & Tailwind CSS. All rights reserved.
        </p>
        <div className="flex justify-center space-x-6 text-2xl">
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">📧</a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">🐦</a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">💼</a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">📱</a>
        </div>
      </div>
    </footer>
  )
}