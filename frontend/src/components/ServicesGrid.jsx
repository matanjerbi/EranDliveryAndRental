import { SERVICES } from '../constants/config'
import ServiceCard from './ServiceCard'

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 bg-charcoal-900">
      <div className="section-container">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="section-title mb-3">השירותים שלנו</h2>
          <p className="text-charcoal-300 text-lg max-w-xl mx-auto">
            ציוד מקצועי ואמין לכל שלבי הבנייה – מהפירוק ועד הגמר
          </p>
        </div>

        {/* Cards grid — also anchors the pricing section */}
        <div id="pricing" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
