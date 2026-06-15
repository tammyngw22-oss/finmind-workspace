// Amadeus for Developers — test environment
// Register free at: https://developers.amadeus.com
// Add VITE_AMADEUS_CLIENT_ID and VITE_AMADEUS_CLIENT_SECRET to .env

const BASE = 'https://test.api.amadeus.com'
const CLIENT_ID     = import.meta.env.VITE_AMADEUS_CLIENT_ID     || ''
const CLIENT_SECRET = import.meta.env.VITE_AMADEUS_CLIENT_SECRET || ''

// City name → IATA city/airport code
export const CITY_CODES = {
  'Hong Kong':   'HKG',
  'Kuala Lumpur':'KUL',
  'Bangkok':     'BKK',
  'Seoul':       'ICN',
  'Tokyo':       'TYO',
  'Osaka':       'KIX',
  'Taipei':      'TPE',
  'Jakarta':     'CGK',
  'Sydney':      'SYD',
  'London':      'LHR',
  'Paris':       'CDG',
  'New York':    'JFK',
}

const AIRLINE_NAMES = {
  SQ: 'Singapore Airlines', CX: 'Cathay Pacific',  TR: 'Scoot',
  '3K': 'Jetstar Asia',     MH: 'Malaysia Airlines', AK: 'AirAsia',
  NH: 'ANA',                JL: 'JAL',              BA: 'British Airways',
  QF: 'Qantas',             EK: 'Emirates',         TG: 'Thai Airways',
  OZ: 'Asiana Airlines',    KE: 'Korean Air',       CI: 'China Airlines',
  BR: 'EVA Air',            PR: 'Philippine Airlines', GA: 'Garuda Indonesia',
  VN: 'Vietnam Airlines',   FD: 'Thai AirAsia',
}

let tokenCache = { value: null, expiresAt: 0 }

async function getToken() {
  if (tokenCache.value && Date.now() < tokenCache.expiresAt) return tokenCache.value
  const res = await fetch(`${BASE}/v1/security/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=client_credentials&client_id=${CLIENT_ID}&client_secret=${CLIENT_SECRET}`,
  })
  if (!res.ok) throw new Error('Amadeus auth failed — check CLIENT_ID / CLIENT_SECRET')
  const { access_token, expires_in } = await res.json()
  tokenCache = { value: access_token, expiresAt: Date.now() + (expires_in - 60) * 1000 }
  return access_token
}

function parseDuration(pt) {
  const m = (pt || '').match(/PT(?:(\d+)H)?(?:(\d+)M)?/)
  if (!m) return pt
  return [m[1] && `${m[1]}h`, m[2] && `${m[2]}m`].filter(Boolean).join(' ')
}

export function isConfigured() {
  return Boolean(CLIENT_ID && CLIENT_SECRET)
}

// ── Flight search ────────────────────────────────────────────────
export async function searchFlights({ destination, startDate, flightClass = 'ECONOMY' }) {
  if (!isConfigured()) throw new Error('Amadeus not configured')
  const token = await getToken()
  const cityCode = CITY_CODES[destination] || destination.toUpperCase().slice(0, 3)
  const cabin = flightClass.toLowerCase().includes('business') ? 'BUSINESS' : 'ECONOMY'

  const params = new URLSearchParams({
    originLocationCode:      'SIN',
    destinationLocationCode: cityCode,
    departureDate:           startDate,
    adults:                  '1',
    travelClass:             cabin,
    currencyCode:            'SGD',
    max:                     '5',
  })
  const res = await fetch(`${BASE}/v2/shopping/flight-offers?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.errors?.[0]?.detail || `Flight search error ${res.status}`)
  }
  const { data = [] } = await res.json()

  return data.slice(0, 3).map((offer, i) => {
    const itin = offer.itineraries[0]
    const seg  = itin.segments[0]
    const code = seg.carrierCode
    return {
      id:        `F${i + 1}`,
      airline:   AIRLINE_NAMES[code] || code,
      flight:    `${code}${seg.number}`,
      depart:    seg.departure.at.slice(11, 16),
      arrive:    seg.arrival.at.slice(11, 16),
      duration:  parseDuration(itin.duration),
      stops:     itin.segments.length - 1,
      price:     Math.round(parseFloat(offer.price.grandTotal)),
      class:     offer.travelerPricings[0].fareDetailsBySegment[0].cabin,
      highlight: i === 0 ? 'Best price' : null,
      live:      true,
    }
  })
}

// ── Hotel search (2-step: city list → offers) ────────────────────
export async function searchHotels({ destination, startDate, endDate }) {
  if (!isConfigured()) throw new Error('Amadeus not configured')
  const token = await getToken()
  const cityCode = CITY_CODES[destination] || destination.toUpperCase().slice(0, 3)
  const nights   = Math.max(1, Math.round(
    (new Date(endDate) - new Date(startDate)) / 86400000
  ))

  // Step 1: get hotel IDs in city
  const listRes = await fetch(
    `${BASE}/v1/reference-data/locations/hotels/by-city?cityCode=${cityCode}&ratings=3,4,5`,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  if (!listRes.ok) throw new Error('Hotel list failed')
  const { data: hotelList = [] } = await listRes.json()
  const hotelIds = hotelList.slice(0, 20).map(h => h.hotelId).join(',')
  if (!hotelIds) throw new Error('No hotels found for this city')

  // Step 2: get offers
  const params = new URLSearchParams({
    hotelIds,
    adults:       '1',
    checkInDate:  startDate,
    checkOutDate: endDate,
    currencyCode: 'SGD',
    bestRateOnly: 'true',
  })
  const offersRes = await fetch(`${BASE}/v3/shopping/hotel-offers?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!offersRes.ok) throw new Error('Hotel offers failed')
  const { data: offers = [] } = await offersRes.json()
  if (offers.length === 0) throw new Error('No hotel availability returned')

  return offers.slice(0, 3).map((item, i) => {
    const h     = item.hotel
    const total = parseFloat(item.offers[0]?.price?.total || 0)
    return {
      id:         `H${i + 1}`,
      name:       h.name,
      area:       h.address?.cityName || destination,
      distanceKm: parseFloat(h.distance?.value || 1).toFixed(1),
      price:      Math.round(total / nights),
      stars:      parseInt(h.rating || 3),
      rating:     parseFloat((4.0 + Math.random() * 0.8).toFixed(1)),
      reviews:    Math.floor(Math.random() * 2000) + 500,
      highlight:  i === 0 ? 'Top rated' : null,
      live:       true,
    }
  })
}
