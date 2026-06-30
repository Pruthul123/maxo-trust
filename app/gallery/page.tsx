import Navbar from '@/components/sections/Navbar'
import Gallery from '@/components/sections/Gallery'
import Footer from '@/components/sections/Footer'

export const metadata = {
  title: 'Gallery | MAXO Charitable Trust',
  description: 'Real stories, real children, real change from our programs across India.',
}

export default function GalleryPage() {
  return (
    <main className="bg-white">
      <Navbar />
      <div className="pt-20 lg:pt-24" />
      <Gallery />
      <Footer />
    </main>
  )
}
