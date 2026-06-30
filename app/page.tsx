import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import WhyDonate from '@/components/sections/WhyDonate'
import ImpactHighlight from '@/components/sections/ImpactHighlight'
import ProductKits from '@/components/sections/ProductKits'
import Footer from '@/components/sections/Footer'

export default function HomePage() {
  return (
    <main className="bg-white">
      <Navbar />
      <Hero />
      <WhyDonate />
      <ImpactHighlight />
      <ProductKits />
      <Footer />
    </main>
  )
}
