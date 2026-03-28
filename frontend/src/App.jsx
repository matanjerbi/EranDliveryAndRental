import Header from './components/Header'
import Hero from './components/Hero'
import ServicesGrid from './components/ServicesGrid'
import PriceCalculator from './components/PriceCalculator'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesGrid />
        <PriceCalculator />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
