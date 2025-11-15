/**
 * Formats cardholder names for display
 * Maps internal database names to user-friendly display names
 */
export function formatCardholderName(name: string): string {
  const nameMap: Record<string, string> = {
    'FREJ SUNDQVIST': 'Frej',
    'LAURA SCHRATT': 'Laurapop'
  }

  return nameMap[name] || name
}

/**
 * Formats currency amounts in Norwegian format
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('nb-NO', {
    style: 'currency',
    currency: 'NOK',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

/**
 * Formats location names with proper capitalization and special characters
 */
export function formatLocation(location: string): string {
  const locationMap: Record<string, string> = {
    'TROMSO': 'Tromsø',
    'TROMSOE': 'Tromsø',
    'TOMSOE': 'Tromsø',
    'TROSMOE': 'Tromsø',
    'TROMS.': 'Tromsø',
    'TROMS': 'Tromsø',
    'TROMSDALEN': 'Tromsdalen',
    'AVD J': 'Tromsø',
    'OSLO': 'Oslo',
    'FORNEBU': 'Fornebu',
    'GARDERMOEN': 'Gardermoen',
    'TRONDHEIM': 'Trondheim',
    'KVALOEYSLETTA': 'Kvaløysletta',
    'KVALOEYA': 'Kvaløya',
    'KVALOYA': 'Kvaløya',
    'JESSHEIM': 'Jessheim',
    'KROKELVDALEN': 'Krokelvdalen',
    'KRISTIANSAND': 'Kristiansand',
    'LORENSKOG': 'Lørenskog',
    'FREDERIKSBERG': 'Frederiksberg',
    'KOBENHAVN': 'København',
    'KOEBENHAVN': 'København',
    'KOEBENHAVN N': 'København N',
    'KOEBENHAVN NV': 'København NV',
    'COPENHAGEN NV': 'København NV',
    'KASTRUP': 'Kastrup',
    'STOCKHOLM': 'Stockholm',
    'STOCKHOLM-ARL': 'Stockholm-Arlanda',
    'UPPSALA': 'Uppsala',
    'LULEA': 'Luleå',
    'LULEAA': 'Luleå',
    'VITTANGI': 'Vittangi',
    'GAMMELSTAD': 'Gammelstad',
    'VAXJO': 'Växjö',
    'ABISKO': 'Abisko',
    'UPPLANDS VAS': 'Upplands Väsby',
    'PORJUS': 'Porjus',
    'BJORKLIDEN': 'Björkliden',
    'GALLIVARE': 'Gällivare',
    'BODEN': 'Boden',
    'JOKKMOKK': 'Jokkmokk',
    'KVIKKJOKK': 'Kvikkjokk',
    'KIRUNA': 'Kiruna',
    'PUOLTIKASVAAR': 'Puoltikasvaar',
    'HAKKAS': 'Häkkås',
    'VANTAA': 'Vantaa',
    'DUBLIN': 'Dublin',
    'WIEN': 'Wien',
    'NUERNBERG': 'Nürnberg',
    'FRANKFURT': 'Frankfurt',
    'WUERZBURG': 'Würzburg',
    'BERLIN': 'Berlin',
    'MUENCHEN': 'München',
    'MUNCHEN': 'München',
    'KOELN': 'Köln',
    'AUGSBURG': 'Augsburg',
    'DUSSELDORF': 'Düsseldorf',
    'FRANKFURT AM': 'Frankfurt am Main',
    'LISBOA': 'Lisboa',
    'SAN FRANCISCO': 'San Francisco',
    'EASYPARK.NO': 'Online',
    'TOOGOODTOGO.N': 'Online',
    'INTERNET': 'Online',
    'MSBILL.INFO': 'Online'
  }

  return locationMap[location.toUpperCase()] || location
}

/**
 * Returns country flag emoji based on location
 */
export function getCountryFlag(location: string): string {
  const normalizedLocation = location.toUpperCase()

  // Norwegian cities
  if (['TROMSO', 'TROMSOE', 'TOMSOE', 'TROSMOE', 'TROMS.', 'TROMS', 'TROMSDALEN', 'AVD J', 'OSLO', 'FORNEBU', 'GARDERMOEN', 'TRONDHEIM', 'KVALOEYSLETTA', 'KVALOEYA', 'KVALOYA', 'JESSHEIM', 'KROKELVDALEN', 'KRISTIANSAND', 'LORENSKOG'].includes(normalizedLocation)) {
    return '🇳🇴'
  }

  // Danish cities
  if (['FREDERIKSBERG', 'KOBENHAVN', 'KOEBENHAVN', 'KOEBENHAVN N', 'KOEBENHAVN NV', 'COPENHAGEN NV', 'KASTRUP'].includes(normalizedLocation)) {
    return '🇩🇰'
  }

  // Swedish cities
  if (['STOCKHOLM', 'STOCKHOLM-ARL', 'UPPSALA', 'LULEA', 'LULEAA', 'VITTANGI', 'GAMMELSTAD', 'VAXJO', 'ABISKO', 'UPPLANDS VAS', 'PORJUS', 'BJORKLIDEN', 'GALLIVARE', 'BODEN', 'JOKKMOKK', 'KVIKKJOKK', 'KIRUNA', 'PUOLTIKASVAAR', 'HAKKAS'].includes(normalizedLocation)) {
    return '🇸🇪'
  }

  // Finnish cities
  if (['VANTAA'].includes(normalizedLocation)) {
    return '🇫🇮'
  }

  // Irish cities
  if (normalizedLocation === 'DUBLIN') {
    return '🇮🇪'
  }

  // Austrian cities
  if (normalizedLocation === 'WIEN') {
    return '🇦🇹'
  }

  // German cities
  if (['NUERNBERG', 'FRANKFURT', 'WUERZBURG', 'BERLIN', 'MUENCHEN', 'MUNCHEN', 'KOELN', 'AUGSBURG', 'DUSSELDORF', 'FRANKFURT AM'].includes(normalizedLocation)) {
    return '🇩🇪'
  }

  // Portuguese cities
  if (normalizedLocation === 'LISBOA') {
    return '🇵🇹'
  }

  // US cities
  if (normalizedLocation === 'SAN FRANCISCO') {
    return '🇺🇸'
  }

  // Online/Internet
  if (['EASYPARK.NO', 'TOOGOODTOGO.N', 'INTERNET', 'MSBILL.INFO'].includes(normalizedLocation)) {
    return '🌐'
  }

  // Default to globe for unknown locations
  return '🌐'
}

/**
 * Formats category names for display
 * Uses the centralized category configuration
 */
export function formatCategory(category: string): string {
  const categoryMap: Record<string, string> = {
    'transport': 'Car and Transport',
    'travel': 'Travel',
    'groceries': 'Groceries',
    'dining': 'Dining',
    'subscriptions': 'Subscriptions',
    'fitness': 'Fitness',
    'shopping': 'Shopping',
    'pharmacy': 'Pharmacy',
    'entertainment': 'Entertainment',
    'books': 'Books',
    'luna': 'Luna',
    'personal_care': 'Personal Care',
    'accommodation': 'Accommodation',
    'uncategorized': 'Uncategorized'
  }

  return categoryMap[category] || category.replace('_', ' ').charAt(0).toUpperCase() + category.replace('_', ' ').slice(1)
}
