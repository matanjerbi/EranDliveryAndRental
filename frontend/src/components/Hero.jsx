import { BUSINESS } from '../constants/config'

const STATS = [
  { value: '10+', label: 'שנות ניסיון' },
  { value: '3',   label: 'אזורי שירות' },
  { value: '4',   label: 'סוגי ציוד' },
  { value: '24/7', label: 'זמינות' },
]

export default function Hero() {
  return (
    <section className="relative bg-charcoal-950 overflow-hidden py-20 md:py-32">
      {/* Diagonal stripe pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #F97316 0px, #F97316 2px, transparent 2px, transparent 60px)',
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative section-container text-center">
        {/* Service areas badge */}
        <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 text-orange-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-8">
          <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
          {BUSINESS.serviceAreas.join(' · ')}
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
          ציוד בניין כבד
          <span className="block text-orange-500 mt-1">להשכרה ולהובלה</span>
        </h1>

        <p className="text-charcoal-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          עגורנים, בובקט ומלגזה – מקצועיות, אמינות ומחירים הוגנים.
          <br />
          <span className="text-charcoal-100 font-semibold">{BUSINESS.fullName}</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contact"
            className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5"
          >
            קבל הצעת מחיר
          </a>
          <a
            href="#calculator"
            className="w-full sm:w-auto border-2 border-charcoal-700 hover:border-orange-500 text-charcoal-200 hover:text-orange-400 font-bold text-lg px-8 py-4 rounded-xl transition-all duration-200"
          >
            מחשבון מחירים
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-charcoal-800 pt-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-orange-500 mb-1">
                {stat.value}
              </div>
              <div className="text-charcoal-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
