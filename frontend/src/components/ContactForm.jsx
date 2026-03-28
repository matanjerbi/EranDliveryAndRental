import { useState } from 'react'
import { SERVICES } from '../constants/config'

const INITIAL_FORM = { name: '', phone: '', email: '', service: '', message: '' }

const inputClass =
  'w-full bg-charcoal-700 border border-charcoal-600 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-white placeholder-charcoal-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors'

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setStatus('success')
        setForm(INITIAL_FORM)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <section id="contact" className="py-20 bg-charcoal-900">
        <div className="section-container">
          <div className="max-w-2xl mx-auto bg-green-900/20 border border-green-600/30 rounded-2xl p-10 text-center">
            <div className="text-5xl mb-4">✅</div>
            <p className="text-green-400 text-xl font-bold mb-2">פנייתך התקבלה בהצלחה!</p>
            <p className="text-charcoal-300">ניצור איתך קשר בהקדם האפשרי.</p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-6 text-orange-400 hover:text-orange-300 text-sm underline transition-colors"
            >
              שלח פנייה נוספת
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-20 bg-charcoal-900">
      <div className="section-container">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-title mb-3">צור קשר</h2>
            <p className="text-charcoal-300 text-lg">
              מלא את הפרטים ונחזור אליך בהקדם עם הצעת מחיר
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-charcoal-800 border border-charcoal-700 rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-charcoal-200 text-sm font-semibold">
                  שם מלא <span className="text-orange-500">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="ישראל ישראלי"
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-charcoal-200 text-sm font-semibold">
                  טלפון <span className="text-orange-500">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  type="tel"
                  placeholder="050-000-0000"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-charcoal-200 text-sm font-semibold">
                  אימייל <span className="text-charcoal-500 font-normal">(אופציונלי)</span>
                </label>
                <input
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="mail@example.com"
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="service" className="text-charcoal-200 text-sm font-semibold">
                  שירות מבוקש
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">בחר שירות...</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.icon} {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-charcoal-200 text-sm font-semibold">
                הודעה <span className="text-orange-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="תאר את הפרויקט שלך, תאריך משוער, מיקום העבודה..."
                className={`${inputClass} resize-none`}
              />
            </div>

            {status === 'error' && (
              <p className="text-red-400 text-sm text-center bg-red-900/20 border border-red-700/30 rounded-lg px-4 py-3">
                שגיאה בשליחת הפנייה. אנא נסה שוב, או צור קשר טלפוני.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-base py-3.5 px-6 rounded-xl transition-colors shadow-lg shadow-orange-500/25"
            >
              {status === 'loading' ? 'שולח...' : 'שלח פנייה'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
