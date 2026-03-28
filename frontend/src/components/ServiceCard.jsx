import { TRANSPORT_FEE } from '../constants/config'

export default function ServiceCard({ service }) {
  return (
    <article className="
      bg-charcoal-800 border border-charcoal-700
      hover:border-orange-500/50 rounded-2xl p-6
      flex flex-col gap-4
      transition-all duration-300
      hover:shadow-xl hover:shadow-orange-500/10
      group
    ">
      {/* Icon + price */}
      <div className="flex items-start justify-between">
        <span className="text-4xl" role="img" aria-label={service.name}>{service.icon}</span>
        <div className="text-left">
          <span className="text-2xl font-extrabold text-orange-500">
            ₪{service.price.toLocaleString()}
          </span>
          <span className="text-charcoal-400 text-sm"> / {service.unit}</span>
        </div>
      </div>

      {/* Title */}
      <div>
        <h3 className="text-white text-xl font-bold">{service.name}</h3>
        <p className="text-orange-400 text-sm font-semibold mt-0.5">{service.subtitle}</p>
      </div>

      {/* Description */}
      <p className="text-charcoal-300 text-sm leading-relaxed flex-1">{service.description}</p>

      {/* Features list */}
      <ul className="flex flex-col gap-1.5">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-charcoal-200 text-sm">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      {/* Transport note */}
      {service.transport && (
        <div className="border-t border-charcoal-700 pt-3">
          <p className="text-charcoal-400 text-xs">
            + דמי הובלה לאתר:{' '}
            <span className="text-orange-400 font-semibold">
              ₪{TRANSPORT_FEE.price.toLocaleString()}
            </span>
          </p>
        </div>
      )}

      {/* CTA */}
      <a
        href="#contact"
        className="
          block text-center py-2.5 px-4 rounded-lg text-sm font-semibold
          bg-charcoal-700 text-charcoal-100
          group-hover:bg-orange-500 group-hover:text-white
          transition-all duration-300 mt-auto
        "
      >
        לפרטים ותיאום
      </a>
    </article>
  )
}
