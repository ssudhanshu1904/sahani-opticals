import BestSellingProducts from './components/home/BestSellingProducts'
import CtaSection from './components/home/CtaSection'
import FeaturedCategories from './components/home/FeaturedCategories'
import Hero from './components/home/Hero'
import Testimonials from './components/home/Testimonials'
import WhyChooseUs from './components/home/WhyChooseUs'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import SectionDivider from './components/ui/SectionDivider'

const App = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-background text-brand-text">
      <div className="pointer-events-none absolute inset-0 paper-texture opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-brand-accent/5 blur-3xl"
        aria-hidden="true"
      />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <SectionDivider />
        <FeaturedCategories />
        <SectionDivider />
        <BestSellingProducts />
        <SectionDivider />
        <WhyChooseUs />
        <SectionDivider />
        <Testimonials />
        <SectionDivider />
        <CtaSection />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}

export default App
