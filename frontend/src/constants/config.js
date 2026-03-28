/**
 * Central configuration — update this file to change prices,
 * contact details, or service areas. No other files need changing.
 */

export const BUSINESS = {
  name: 'ערן הובלות',
  fullName: 'ערן הובלות והשכרת ציוד חומרי בניין',
  address: "שד' הלל 54, מודיעין עילית",
  phone: '053-361-5428',
  whatsapp: '972533615428',
  serviceAreas: ['מודיעין עילית', 'שילת', 'מודיעין'],
  googleMapsUrl: 'https://maps.google.com/?q=שד+הלל+54+מודיעין+עילית',
}

export const SERVICES = [
  {
    id: 'high_crane',
    icon: '🏗️',
    name: 'מנוף גבוה',
    subtitle: 'קומה 2 ומעלה',
    price: 600,
    unit: 'שעה',
    transport: false,
    description: 'הובלת חומרים והרמתם לגובה קומה 2 ומעלה. מותאם לעבודות בניה רב-קומתית.',
    features: ['מתאים לבניין רב קומות', 'הפעלה מקצועית', 'בטיחות מלאה'],
  },
  {
    id: 'low_crane',
    icon: '🏚️',
    name: 'מנוף נמוך',
    subtitle: 'עד קומה 2',
    price: 300,
    unit: 'שעה',
    transport: false,
    description: 'הובלת חומרים והרמתם לגובה עד קומה 2. פתרון חסכוני לבתים פרטיים.',
    features: ['מתאים לבתים פרטיים', 'ביצוע מהיר', 'נגישות גבוהה'],
  },
  {
    id: 'bobcat',
    icon: '🚜',
    name: 'בובקט',
    subtitle: 'שכירות יומית',
    price: 1200,
    unit: 'יום',
    transport: true,
    description: 'בובקט רב-תכליתי לחפירה, פינוי פסולת ועבודות עפר.',
    features: ['דחיפה וחפירה', 'גמישות גבוהה בשטח', 'כולל מפעיל'],
  },
  {
    id: 'forklift',
    icon: '⚙️',
    name: 'מלגזה',
    subtitle: 'שכירות יומית',
    price: 1200,
    unit: 'יום',
    transport: true,
    description: 'מלגזה חזקה לפריקה, טעינה ומשטחי עבודה בגובה.',
    features: ['פריקה וטעינה', 'נשיאת משקלים גבוהים', 'אמינות מלאה'],
  },
]

export const TRANSPORT_FEE = {
  price: 300,
  label: 'דמי הובלה לאתר',
}
