// Simple destination string → ISO 3166-1 alpha-2 lookup
// Covers the most commonly traveled countries
const lookup = {
  'japan': 'JP', 'tokyo': 'JP', 'kyoto': 'JP', 'osaka': 'JP',
  'france': 'FR', 'paris': 'FR', 'lyon': 'FR', 'nice': 'FR',
  'italy': 'IT', 'rome': 'IT', 'venice': 'IT', 'florence': 'IT', 'milan': 'IT',
  'spain': 'ES', 'madrid': 'ES', 'barcelona': 'ES', 'seville': 'ES',
  'germany': 'DE', 'berlin': 'DE', 'munich': 'DE', 'hamburg': 'DE',
  'united kingdom': 'GB', 'uk': 'GB', 'london': 'GB', 'england': 'GB', 'scotland': 'GB',
  'united states': 'US', 'usa': 'US', 'new york': 'US', 'los angeles': 'US',
  'canada': 'CA', 'toronto': 'CA', 'vancouver': 'CA', 'montreal': 'CA',
  'mexico': 'MX', 'mexico city': 'MX', 'cancun': 'MX', 'oaxaca': 'MX',
  'brazil': 'BR', 'rio de janeiro': 'BR', 'são paulo': 'BR', 'sao paulo': 'BR',
  'argentina': 'AR', 'buenos aires': 'AR',
  'peru': 'PE', 'lima': 'PE', 'cusco': 'PE', 'machu picchu': 'PE',
  'colombia': 'CO', 'bogota': 'CO', 'medellin': 'CO', 'cartagena': 'CO',
  'portugal': 'PT', 'lisbon': 'PT', 'porto': 'PT',
  'greece': 'GR', 'athens': 'GR', 'santorini': 'GR',
  'turkey': 'TR', 'istanbul': 'TR', 'cappadocia': 'TR',
  'thailand': 'TH', 'bangkok': 'TH', 'chiang mai': 'TH', 'phuket': 'TH',
  'vietnam': 'VN', 'hanoi': 'VN', 'ho chi minh': 'VN', 'hoi an': 'VN',
  'cambodia': 'KH', 'siem reap': 'KH', 'phnom penh': 'KH',
  'indonesia': 'ID', 'bali': 'ID', 'jakarta': 'ID',
  'india': 'IN', 'delhi': 'IN', 'mumbai': 'IN', 'jaipur': 'IN', 'goa': 'IN',
  'nepal': 'NP', 'kathmandu': 'NP',
  'china': 'CN', 'beijing': 'CN', 'shanghai': 'CN',
  'south korea': 'KR', 'korea': 'KR', 'seoul': 'KR',
  'taiwan': 'TW', 'taipei': 'TW',
  'singapore': 'SG',
  'malaysia': 'MY', 'kuala lumpur': 'MY',
  'philippines': 'PH', 'manila': 'PH',
  'australia': 'AU', 'sydney': 'AU', 'melbourne': 'AU',
  'new zealand': 'NZ', 'auckland': 'NZ', 'queenstown': 'NZ',
  'south africa': 'ZA', 'cape town': 'ZA', 'johannesburg': 'ZA',
  'morocco': 'MA', 'marrakech': 'MA', 'fez': 'MA',
  'egypt': 'EG', 'cairo': 'EG', 'luxor': 'EG',
  'kenya': 'KE', 'nairobi': 'KE',
  'tanzania': 'TZ',
  'iceland': 'IS', 'reykjavik': 'IS',
  'norway': 'NO', 'oslo': 'NO', 'bergen': 'NO',
  'sweden': 'SE', 'stockholm': 'SE',
  'denmark': 'DK', 'copenhagen': 'DK',
  'finland': 'FI', 'helsinki': 'FI',
  'netherlands': 'NL', 'amsterdam': 'NL',
  'belgium': 'BE', 'brussels': 'BE', 'bruges': 'BE',
  'switzerland': 'CH', 'zurich': 'CH', 'geneva': 'CH',
  'austria': 'AT', 'vienna': 'AT',
  'czech republic': 'CZ', 'czechia': 'CZ', 'prague': 'CZ',
  'hungary': 'HU', 'budapest': 'HU',
  'poland': 'PL', 'warsaw': 'PL', 'krakow': 'PL',
  'croatia': 'HR', 'dubrovnik': 'HR', 'split': 'HR',
  'slovenia': 'SI', 'ljubljana': 'SI',
  'ireland': 'IE', 'dublin': 'IE',
  'israel': 'IL', 'tel aviv': 'IL', 'jerusalem': 'IL',
  'jordan': 'JO', 'amman': 'JO', 'petra': 'JO',
  'uae': 'AE', 'dubai': 'AE', 'abu dhabi': 'AE',
  'qatar': 'QA', 'doha': 'QA',
  'cuba': 'CU', 'havana': 'CU',
  'costa rica': 'CR', 'san jose': 'CR',
  'ecuador': 'EC', 'quito': 'EC', 'galapagos': 'EC',
  'chile': 'CL', 'santiago': 'CL', 'patagonia': 'CL',
  'bolivia': 'BO', 'la paz': 'BO',
  'myanmar': 'MM', 'burma': 'MM', 'yangon': 'MM',
  'laos': 'LA', 'luang prabang': 'LA',
  'sri lanka': 'LK', 'colombo': 'LK',
  'maldives': 'MV',
  'bhutan': 'BT', 'thimphu': 'BT',
  'mongolia': 'MN', 'ulaanbaatar': 'MN',
  'russia': 'RU', 'moscow': 'RU', 'st. petersburg': 'RU',
}

export function destinationToCountryCode(destination) {
  if (!destination) return null
  const key = destination.toLowerCase().trim()
  // Direct match
  if (lookup[key]) return lookup[key]
  // Partial match — check if any known keyword appears in the destination string
  for (const [k, code] of Object.entries(lookup)) {
    if (key.includes(k)) return code
  }
  return null
}
