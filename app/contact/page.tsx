import Navbar from '@/components/sections/Navbar'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

export const metadata = {
  title: 'Contact Us | MAXO Charitable Trust',
  description: 'Get in touch with MAXO. Whether you want to donate, volunteer, partner, or learn more.',
}

export default function ContactPage() {
  return (
    <main className="bg-white">
      <Navbar />
      <div className="pt-20 lg:pt-24" />
      <Contact />
      <Footer />
    </main>
  )
}
