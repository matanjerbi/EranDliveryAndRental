import { useState } from 'react'
import { SERVICES, TRANSPORT_FEE } from '../constants/config'

export default function PriceCalculator() {
  const [selectedId, setSelectedId] = useState(SERVICES[0].id)
  const [quantity, setQuantity] = useState(1)
  const [withTransport, setWithTransport] = useState(false)

  const selected = SERVICES.find((s) => s.id === selectedId)
  const serviceTotal = selected.price * quantity
  const transportTotal = withTransport && selected.transport ? TRANSPORT_FEE.price : 0
  const total = serviceTotal + transportTotal

  const handleSelectService = (id) => {
    setSelectedId(id)
    setWithTransport(false)
  }

  const decreaseQty = () => setQuantity((q) => Math.max(1, q - 1))
  const increaseQty = () => setQuantity((q) => q + 1)

  return (
    <section id="calculator" className="py-20 bg-charcoal-950">
      <div className="section-container">
        <div className="max-w-2xl mx-auto">

          <div className="text-center mb-10">
            <h2 className="section-title mb-3">מחשבון עלויות</h2>
            <p className="text-charcoal-300 text-lg">
              בחר שירות וכמות לחישוב הערכת מחיר מיידית
            </p>
          </div>

          <div className="bg-charcoal-800 border border-charcoal-700 rounded-2xl p-6 sm:p-8 flex flex-col gap-7">

            {/* Service selector */}
            <div>
              <p className="text-charcoal-200 font-semibold mb-3 text-sm">בחר שירות</p>
              <div className="grid grid-cols-2 gap-3">
                {SERVICES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectService(s.id)}
                    className={`flex flex-col items-start p-3 rounded-xl border text-right transition-all duration-200 ${
                      selectedId === s.id
                        ? 'border-orange-500 bg-orange-500/10 text-white'
                        : 'border-charcoal-600 text-charcoal-300 hover:border-charcoal-500 hover:text-white'
                    }`}
                  >
                    <span className="text-xl mb-1">{s.icon}</span>
                    <span className="font-bold text-sm">{s.name}</span>
                    <span className="text-orange-400 text-xs font-medium mt-0.5">
                      ₪{s.price.toLocaleString()} / {s.unit}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity picker */}
            <div>
              <p className="text-charcoal-200 font-semibold mb-3 text-sm">
                כמות ({selected.unit}ות)
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={decreaseQty}
                  disabled={quantity <= 1}
                  aria-label="הפחת"
                  className="w-10 h-10 rounded-lg bg-charcoal-700 hover:bg-charcoal-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xl flex items-center justify-center transition-colors"
                >
                  −
                </button>
                <span className="text-3xl font-bold text-white w-12 text-center tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={increaseQty}
                  aria-label="הוסף"
                  className="w-10 h-10 rounded-lg bg-charcoal-700 hover:bg-charcoal-600 text-white font-bold text-xl flex items-center justify-center transition-colors"
                >
                  +
                </button>
                <span className="text-charcoal-400 text-sm">{selected.unit}ות</span>
              </div>
            </div>

            {/* Transport toggle — only for bobcat / forklift */}
            {selected.transport && (
              <div className="flex items-center justify-between bg-charcoal-700/50 rounded-xl p-4">
                <div>
                  <p className="text-charcoal-100 font-semibold text-sm">{TRANSPORT_FEE.label}</p>
                  <p className="text-charcoal-400 text-xs mt-0.5">
                    ₪{TRANSPORT_FEE.price.toLocaleString()} חד-פעמי
                  </p>
                </div>
                <button
                  role="switch"
                  aria-checked={withTransport}
                  onClick={() => setWithTransport((v) => !v)}
                  className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    withTransport ? 'bg-orange-500' : 'bg-charcoal-600'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-200 ${
                      withTransport ? 'right-0.5' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>
            )}

            {/* Price breakdown */}
            <div className="border-t border-charcoal-700 pt-5 flex flex-col gap-2">
              <div className="flex justify-between text-charcoal-300 text-sm">
                <span>
                  {selected.name} × {quantity} {selected.unit}
                  {quantity > 1 ? 'ות' : ''}
                </span>
                <span>₪{serviceTotal.toLocaleString()}</span>
              </div>

              {transportTotal > 0 && (
                <div className="flex justify-between text-charcoal-300 text-sm">
                  <span>{TRANSPORT_FEE.label}</span>
                  <span>₪{transportTotal.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between items-baseline text-white font-extrabold text-2xl border-t border-charcoal-600 mt-2 pt-4">
                <span>סה&quot;כ משוער</span>
                <span className="text-orange-500 tabular-nums">₪{total.toLocaleString()}</span>
              </div>

              <p className="text-charcoal-500 text-xs mt-1">* מחיר אינדיקטיבי, לא כולל מע&quot;מ</p>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="block text-center bg-orange-500 hover:bg-orange-600 text-white font-bold text-base py-3.5 px-6 rounded-xl transition-colors shadow-lg shadow-orange-500/25"
            >
              קבל הצעת מחיר רשמית
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
