// ── Employee Grade Policy ────────────────────────────────────────
export const gradePolicies = {
  'L1-L3': {
    label: 'Junior Staff (L1–L3)',
    flightClass: 'Economy',
    hotelCapLocal: 150,
    hotelCapOverseas: 250,
    perDiem: 60,
    advanceBookingDays: 14,
    requiresPreApproval: true,
  },
  'L4-L5': {
    label: 'Senior Staff (L4–L5)',
    flightClass: 'Economy',
    hotelCapLocal: 250,
    hotelCapOverseas: 350,
    perDiem: 90,
    advanceBookingDays: 7,
    requiresPreApproval: false,
  },
  'L6-L7': {
    label: 'Manager (L6–L7)',
    flightClass: 'Business (flights > 4 hrs)',
    hotelCapLocal: 350,
    hotelCapOverseas: 500,
    perDiem: 130,
    advanceBookingDays: 3,
    requiresPreApproval: false,
  },
  'L8+': {
    label: 'Director / VP (L8+)',
    flightClass: 'Business',
    hotelCapLocal: 500,
    hotelCapOverseas: 800,
    perDiem: 200,
    advanceBookingDays: 0,
    requiresPreApproval: false,
  },
}

// ── Mock Flight Options ──────────────────────────────────────────
export const mockFlights = {
  'Tokyo': [
    { id: 'F1', airline: 'Singapore Airlines', flight: 'SQ637', depart: '08:30', arrive: '16:25', duration: '6h 55m', stops: 0, price: 890, class: 'Economy', score: 4.8, highlight: 'Best rated' },
    { id: 'F2', airline: 'Japan Airlines', flight: 'JL712', depart: '11:15', arrive: '19:10', duration: '6h 55m', stops: 0, price: 820, class: 'Economy', score: 4.6, highlight: 'Best value' },
    { id: 'F3', airline: 'ANA', flight: 'NH841', depart: '23:55', arrive: '07:50+1', duration: '6h 55m', stops: 0, price: 760, class: 'Economy', score: 4.5, highlight: 'Lowest price' },
    { id: 'F4', airline: 'Scoot', flight: 'TR808', depart: '06:00', arrive: '13:55', duration: '6h 55m', stops: 0, price: 580, class: 'Economy', score: 3.9, highlight: null },
    { id: 'F5', airline: 'Singapore Airlines', flight: 'SQ639', depart: '18:45', arrive: '02:40+1', duration: '6h 55m', stops: 0, price: 950, class: 'Economy', score: 4.7, highlight: null },
  ],
  'Kuala Lumpur': [
    { id: 'F1', airline: 'Singapore Airlines', flight: 'SQ108', depart: '07:00', arrive: '08:05', duration: '1h 05m', stops: 0, price: 180, class: 'Economy', score: 4.7, highlight: 'Best rated' },
    { id: 'F2', airline: 'Malaysia Airlines', flight: 'MH608', depart: '09:30', arrive: '10:35', duration: '1h 05m', stops: 0, price: 155, class: 'Economy', score: 4.4, highlight: 'Best value' },
    { id: 'F3', airline: 'AirAsia', flight: 'AK714', depart: '06:15', arrive: '07:20', duration: '1h 05m', stops: 0, price: 95, class: 'Economy', score: 3.7, highlight: 'Lowest price' },
    { id: 'F4', airline: 'Batik Air', flight: 'OD611', depart: '13:00', arrive: '14:05', duration: '1h 05m', stops: 0, price: 140, class: 'Economy', score: 4.1, highlight: null },
    { id: 'F5', airline: 'Malaysia Airlines', flight: 'MH612', depart: '17:45', arrive: '18:50', duration: '1h 05m', stops: 0, price: 170, class: 'Economy', score: 4.3, highlight: null },
  ],
  'London': [
    { id: 'F1', airline: 'Singapore Airlines', flight: 'SQ317', depart: '23:55', arrive: '06:20+1', duration: '13h 25m', stops: 0, price: 3200, class: 'Business', score: 4.9, highlight: 'Best rated' },
    { id: 'F2', airline: 'British Airways', flight: 'BA12', depart: '22:30', arrive: '05:10+1', duration: '13h 40m', stops: 0, price: 2950, class: 'Business', score: 4.6, highlight: 'Best value' },
    { id: 'F3', airline: 'Qatar Airways', flight: 'QR521', depart: '03:10', arrive: '13:30', duration: '16h 20m', stops: 1, price: 2400, class: 'Business', score: 4.7, highlight: 'Lowest price' },
    { id: 'F4', airline: 'Emirates', flight: 'EK404', depart: '02:20', arrive: '12:45', duration: '16h 25m', stops: 1, price: 2650, class: 'Business', score: 4.8, highlight: null },
    { id: 'F5', airline: 'Singapore Airlines', flight: 'SQ321', depart: '13:30', arrive: '20:05', duration: '13h 35m', stops: 0, price: 3450, class: 'Economy', score: 4.7, highlight: null },
  ],
}

// ── Mock Hotel Options ───────────────────────────────────────────
export const mockHotels = {
  'Tokyo': [
    { id: 'H1', name: 'The Strings by InterContinental', area: 'Shinjuku', distanceKm: 0.8, price: 320, stars: 5, rating: 4.7, reviews: 2341, withinBudget: false, highlight: 'Top pick' },
    { id: 'H2', name: 'Shinjuku Granbell Hotel', area: 'Shinjuku', distanceKm: 1.2, price: 280, stars: 4, rating: 4.5, reviews: 1876, withinBudget: true, highlight: 'Best value' },
    { id: 'H3', name: 'Candeo Hotels Tokyo Shinjuku', area: 'Shinjuku', distanceKm: 0.5, price: 210, stars: 4, rating: 4.4, reviews: 3102, withinBudget: true, highlight: 'Closest' },
    { id: 'H4', name: 'Hyatt Regency Tokyo', area: 'Nishi-Shinjuku', distanceKm: 1.5, price: 420, stars: 5, rating: 4.8, reviews: 4210, withinBudget: false, highlight: null },
    { id: 'H5', name: 'Dormy Inn Shinjuku', area: 'Kabukicho', distanceKm: 1.8, price: 160, stars: 3, rating: 4.2, reviews: 5634, withinBudget: true, highlight: 'Lowest price' },
  ],
  'Kuala Lumpur': [
    { id: 'H1', name: 'Traders Hotel Kuala Lumpur', area: 'KLCC', distanceKm: 0.3, price: 220, stars: 5, rating: 4.6, reviews: 3241, withinBudget: true, highlight: 'Top pick' },
    { id: 'H2', name: 'Aloft Kuala Lumpur Sentral', area: 'KL Sentral', distanceKm: 2.1, price: 185, stars: 4, rating: 4.4, reviews: 2108, withinBudget: true, highlight: 'Best value' },
    { id: 'H3', name: 'Doubletree by Hilton KL', area: 'Jalan Ampang', distanceKm: 0.8, price: 195, stars: 4, rating: 4.5, reviews: 1934, withinBudget: true, highlight: 'Closest' },
    { id: 'H4', name: 'Mandarin Oriental KL', area: 'KLCC', distanceKm: 0.2, price: 380, stars: 5, rating: 4.9, reviews: 5421, withinBudget: false, highlight: null },
    { id: 'H5', name: 'Berjaya Times Square Hotel', area: 'Imbi', distanceKm: 3.2, price: 120, stars: 4, rating: 4.0, reviews: 2876, withinBudget: true, highlight: 'Lowest price' },
  ],
  'London': [
    { id: 'H1', name: 'Park Lane Mews Hotel', area: 'Mayfair', distanceKm: 1.2, price: 420, stars: 4, rating: 4.6, reviews: 1823, withinBudget: true, highlight: 'Top pick' },
    { id: 'H2', name: 'citizenM London Bankside', area: 'South Bank', distanceKm: 2.8, price: 280, stars: 4, rating: 4.5, reviews: 6234, withinBudget: true, highlight: 'Best value' },
    { id: 'H3', name: 'Marriott London County Hall', area: 'Westminster', distanceKm: 2.1, price: 510, stars: 5, rating: 4.7, reviews: 3102, withinBudget: false, highlight: null },
    { id: 'H4', name: 'Travelodge London City', area: 'City of London', distanceKm: 1.8, price: 180, stars: 3, rating: 4.0, reviews: 4521, withinBudget: true, highlight: 'Lowest price' },
    { id: 'H5', name: 'The Hoxton, Shoreditch', area: 'Shoreditch', distanceKm: 3.5, price: 350, stars: 4, rating: 4.8, reviews: 7823, withinBudget: true, highlight: 'Highest rated' },
  ],
}

// ── Approval Chain ───────────────────────────────────────────────
export const approvalChain = [
  { id: 1, role: 'Team Lead', name: 'Marcus Tan', eta: '~4 hrs', status: 'pending' },
  { id: 2, role: 'Finance Review', name: 'Sarah Lim', eta: '1 working day', status: 'pending' },
  { id: 3, role: 'Payment Processing', name: 'Auto', eta: '2–3 working days', status: 'pending' },
  { id: 4, role: 'Expense Posted', name: 'System', eta: 'Auto', status: 'pending' },
]

// ── Destination Cost Estimates (per night in SGD) ─────────────────
// estimatedHotelCost: average hotel cost range for business travel
// estimatedFlightMultiplier: multiplier for flight cost comparison
export const DESTINATION_COSTS = {
  'Singapore': { hotelCost: 200, isDomestic: true },
  'Kuala Lumpur, Malaysia': { hotelCost: 180, isDomestic: false },
  'Bangkok, Thailand': { hotelCost: 200, isDomestic: false },
  'Hong Kong': { hotelCost: 350, isDomestic: false },
  'Seoul, South Korea': { hotelCost: 280, isDomestic: false },
  'Shanghai, China': { hotelCost: 250, isDomestic: false },
  'Tokyo, Japan': { hotelCost: 350, isDomestic: false },
  'Osaka, Japan': { hotelCost: 300, isDomestic: false },
  'Kyoto, Japan': { hotelCost: 320, isDomestic: false },
  'Taipei, Taiwan': { hotelCost: 250, isDomestic: false },
  'Jakarta, Indonesia': { hotelCost: 220, isDomestic: false },
  'Manila, Philippines': { hotelCost: 230, isDomestic: false },
  'Ho Chi Minh City, Vietnam': { hotelCost: 200, isDomestic: false },
  'Sydney, Australia': { hotelCost: 350, isDomestic: false },
  'Melbourne, Australia': { hotelCost: 330, isDomestic: false },
  'London, UK': { hotelCost: 450, isDomestic: false },
  'Paris, France': { hotelCost: 420, isDomestic: false },
  'New York, USA': { hotelCost: 500, isDomestic: false },
  'San Francisco, USA': { hotelCost: 520, isDomestic: false },
  'Beijing, China': { hotelCost: 280, isDomestic: false },
}

// Get policy-compliant destinations based on employee grade
export function getCompliantDestinations(grade) {
  const policy = gradePolicies[grade]
  if (!policy) return []

  const hotelCap = policy.hotelCapOverseas

  return Object.entries(DESTINATION_COSTS)
    .filter(([dest, costs]) => {
      // Domestic travel (Singapore) always compliant
      if (costs.isDomestic) return true
      // Overseas: only show if hotel cost is within policy
      return costs.hotelCost <= hotelCap
    })
    .map(([dest]) => dest)
}

export const DESTINATIONS = Object.keys(DESTINATION_COSTS)
