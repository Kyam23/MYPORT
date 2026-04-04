import './globals.css'
import { ThemeProvider } from '@/components/Theme-Provider'
import Header from '@/components/Header'
import Footer from '@/components/Footer'  

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Header />
          {children}
        </ThemeProvider>
        <Footer />
      </body>
    </html>
  )
}