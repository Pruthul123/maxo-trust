import Navbar from '@/components/sections/Navbar'
import AboutPageDetail from '@/components/sections/AboutPageDetail'
import Footer from '@/components/sections/Footer'

export const metadata = {
  title: 'About Us | MAXO Charitable Trust',
  description: 'Learn about MAXO Foundation\'s mission to empower underprivileged children and youth through education. Discover our journey, impact, and team.',
}

export default function AboutPage() {
  return (
    <main className="bg-white">
      <Navbar />
      <AboutPageDetail />
      <Footer />
    </main>
  )
}
