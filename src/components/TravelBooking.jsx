import { useState } from 'react'
import {
  Plane, Hotel, MapPin, X, Briefcase, Star,
  ArrowRight, Shield, AlertTriangle, Sparkles,
  CheckCircle2, Clock, ExternalLink, ThumbsUp, RefreshCw, Building2
} from 'lucide-react'
import { gradePolicies, approvalChain } from '../data/travelData'
import { fetchTravelOptions } from '../api/aiClient'
import { searchFlights, searchHotels, isConfigured as amadeusReady } from '../api/amadeus'

const ALL_DESTINATIONS = [
  'Kuala Lumpur', 'Bangkok', 'Hong Kong', 'Seoul',
  'Tokyo', 'Osaka', 'Taipei', 'Jakarta',
  'Sydney', 'London', 'Paris', 'New York',
]

// Safety net: strip ISO date prefix from AI-returned timestamps
function fmtTime(t) {
  if (!t) return t
  const m = String(t).match(/T(\d{2}:\d{2})/)
  return m ? m[1] : t
}

function FlightCard({ flight, selected, onSelect, policy }) {
  const withinClass = policy.flightClass === 'Economy'
    ? flight.class === 'Economy'
    : true

  return (
    <button onClick={onSelect}
      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all ${
        selected
          ? 'border-emerald-400 bg-emerald-50'
          : 'border-slate-200 hover:border-slate-300 bg-white'
      }`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-800 shrink-0">{flight.airline}</span>
            <span className="text-xs text-slate-400 font-mono shrink-0">{flight.flight}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-semibold text-slate-700">{fmtTime(flight.depart)}</span>
            <span className="text-xs text-slate-300">→</span>
            <span className="text-sm font-semibold text-slate-700">{fmtTime(flight.arrive)}</span>
            <span className="text-xs text-slate-400">· {flight.duration}</span>
            {flight.stops === 0 && <span className="text-[10px] text-emerald-600 font-medium">Non-stop</span>}
          </div>
          {flight.highlight && (
            <span className="inline-block text-[10px] bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded-full font-medium mt-1">{flight.highlight}</span>
          )}
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-bold text-slate-800">S${flight.price}</p>
          <div className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium mt-1 ${
            withinClass ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
          }`}>
            {withinClass ? '✓ Policy ok' : '⚠ Check policy'}
          </div>
        </div>
      </div>
    </button>
  )
}

function HotelCard({ hotel, selected, onSelect, policy, hasVenue }) {
  const withinBudget = hotel.price <= policy.hotelCapOverseas
  return (
    <button onClick={onSelect}
      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all ${
        selected
          ? 'border-emerald-400 bg-emerald-50'
          : 'border-slate-200 hover:border-slate-300 bg-white'
      }`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold text-slate-800 leading-tight">{hotel.name}</span>
          </div>
          {hotel.highlight && (
            <span className="inline-block text-[10px] bg-purple-50 text-purple-500 px-1.5 py-0.5 rounded-full font-medium mt-0.5">{hotel.highlight}</span>
          )}
          <div className="flex items-center gap-2 mt-1">
            <MapPin size={10} className="text-slate-400 shrink-0" />
            <span className="text-xs text-slate-400">
              {hotel.area} · {hotel.distanceKm}km {hasVenue ? 'from venue' : 'from centre'}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            {Array.from({ length: hotel.stars }).map((_, i) => (
              <Star key={i} size={9} className="text-amber-400 fill-amber-400" />
            ))}
            <span className="text-xs text-slate-500 ml-1">{hotel.rating} ({hotel.reviews.toLocaleString()} reviews)</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-bold text-slate-800">S${hotel.price}<span className="text-[10px] text-slate-400 font-normal">/night</span></p>
          <div className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium mt-1 ${
            withinBudget ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-500'
          }`}>
            {withinBudget ? '✓ Within cap' : `Over S$${policy.hotelCapOverseas} cap`}
          </div>
        </div>
      </div>
    </button>
  )
}

function ApprovalChainView() {
  // Only auto-complete step 1 (Team Lead) — Finance and beyond require human action
  const [teamLeadDone, setTeamLeadDone] = useState(false)
  useState(() => {
    const t = setTimeout(() => setTeamLeadDone(true), 900)
    return () => clearTimeout(t)
  })

  return (
    <div className="space-y-2 mt-3">
      {approvalChain.map((item, i) => {
        const done = i === 0 && teamLeadDone
        const pending = i === 1 && teamLeadDone   // Finance Review awaiting action
        const waiting = i > 1

        return (
          <div key={item.id} className={`flex items-center gap-3 p-2.5 rounded-lg transition-all ${
            done ? 'bg-emerald-50' : pending ? 'bg-amber-50' : 'bg-slate-50'
          }`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
              done ? 'bg-emerald-500' : pending ? 'bg-amber-400' : 'bg-slate-200'
            }`}>
              {done
                ? <CheckCircle2 size={12} className="text-white" />
                : pending
                  ? <Clock size={12} className="text-white" />
                  : <span className="text-[10px] text-slate-400 font-bold">{i + 1}</span>}
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-slate-700">{item.role}</p>
              <p className="text-[10px] text-slate-400">{item.name} · {item.eta}</p>
            </div>
            {done    && <span className="text-[10px] text-emerald-600 font-medium">Done</span>}
            {pending && <span className="text-[10px] text-amber-500 font-medium">Pending</span>}
            {waiting && <span className="text-[10px] text-slate-300 font-medium">Waiting</span>}
          </div>
        )
      })}
    </div>
  )
}

export default function TravelBooking({ onClose }) {
  const [form, setForm] = useState({
    destination: '',
    venue: '',
    departureCity: 'Singapore',
    startDate: '',
    endDate: '',
    purpose: '',
    grade: 'L4-L5',
  })
  const [step, setStep]             = useState('form')
  const [selectedFlight, setSelectedFlight] = useState(null)
  const [selectedHotel, setSelectedHotel]   = useState(null)
  const [aiOptions, setAiOptions]   = useState(null)
  const [aiLoading, setAiLoading]   = useState(false)
  const [aiError, setAiError]       = useState(null)
  const [dataSource, setDataSource] = useState({ flights: 'ai', hotels: 'ai' })

  const policy = gradePolicies[form.grade] || gradePolicies['L4-L5']
  const nights = form.startDate && form.endDate
    ? Math.max(1, Math.round((new Date(form.endDate) - new Date(form.startDate)) / 86400000))
    : 4

  const flights = aiOptions?.flights ?? []
  const hotels  = aiOptions?.hotels  ?? []

  const flightCost        = selectedFlight?.price ?? 0
  const hotelCost         = selectedHotel ? selectedHotel.price * nights : 0
  const totalReimbursable = flightCost + hotelCost

  // Trip.com links — pass real dates when available
  const destSlug = encodeURIComponent(form.destination || 'destination')
  const tripComFlights = form.startDate
    ? `https://www.trip.com/flights/?dcity=SIN&acity=${destSlug}&ddate=${form.startDate.replace(/-/g, '')}`
    : 'https://www.trip.com/flights/'
  const tripComHotels = form.startDate && form.endDate
    ? `https://www.trip.com/hotels/list?cityName=${destSlug}&checkin=${form.startDate}&checkout=${form.endDate}`
    : 'https://www.trip.com/hotels/'

  const loadAIOptions = async () => {
    setAiLoading(true)
    setAiError(null)
    setAiOptions(null)
    setSelectedFlight(null)
    setSelectedHotel(null)
    setDataSource({ flights: 'ai', hotels: 'ai' })

    const useAmadeus = amadeusReady() && form.startDate && form.endDate
    let flights = [], hotels = [], flightSrc = 'ai', hotelSrc = 'ai'

    try {
      if (useAmadeus) {
        // Try Amadeus for flights
        try {
          flights = await searchFlights({
            destination: form.destination,
            startDate:   form.startDate,
            flightClass: policy.flightClass,
          })
          flightSrc = 'live'
        } catch {
          // fall back to AI
        }

        // Try Amadeus for hotels
        try {
          hotels = await searchHotels({
            destination: form.destination,
            startDate:   form.startDate,
            endDate:     form.endDate,
          })
          hotelSrc = 'live'
        } catch {
          // fall back to AI
        }
      }

      // Fill in any missing component with AI
      if (flights.length === 0 || hotels.length === 0) {
        const ai = await fetchTravelOptions({
          destination: form.destination,
          venue:       form.venue,
          startDate:   form.startDate,
          endDate:     form.endDate,
          nights,
          policy,
        })
        if (flights.length === 0) flights = ai.flights ?? []
        if (hotels.length  === 0) hotels  = ai.hotels  ?? []
      }

      setDataSource({ flights: flightSrc, hotels: hotelSrc })
      setAiOptions({ flights, hotels })
    } catch (e) {
      setAiError('Could not load options. Please try again.')
    } finally {
      setAiLoading(false)
    }
  }

  const handleSearch = () => {
    if (!form.destination.trim()) return
    setStep('results')
    loadAIOptions()
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100 sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <Plane size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">Book Business Travel</h2>
              <p className="text-xs text-slate-400">
                {step === 'form' ? 'Policy check · AI-curated options'
                  : step === 'results' ? 'Select your flight & hotel'
                  : 'Approval submitted'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100">
            <X size={16} className="text-slate-400" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">

          {/* ── STEP 1: FORM ── */}
          {step === 'form' && (
            <div className="space-y-4 fade-in">
              {/* Policy banner */}
              <div className="bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-100 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield size={13} className="text-emerald-500" />
                  <span className="text-xs font-semibold text-emerald-700">Your Policy ({form.grade})</span>
                </div>
                <div className="grid grid-cols-2 gap-y-1.5 text-xs">
                  <span className="text-slate-500">Flight class</span>
                  <span className="font-medium text-slate-700">{policy.flightClass}</span>
                  <span className="text-slate-500">Hotel cap</span>
                  <span className="font-medium text-slate-700">S${policy.hotelCapOverseas}/night</span>
                  <span className="text-slate-500">Per diem</span>
                  <span className="font-medium text-amber-600">S${policy.perDiem}/day · claim after trip</span>
                  {policy.requiresPreApproval && (
                    <span className="col-span-2 flex items-center gap-1 text-amber-600 mt-1">
                      <AlertTriangle size={11} />Pre-approval required for this grade
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Destination City *</label>
                <div className="relative">
                  <MapPin size={13} className="absolute left-3 top-3 text-slate-400" />
                  <input type="text" value={form.destination}
                    onChange={e => setForm({ ...form, destination: e.target.value })}
                    placeholder="e.g. Hong Kong, Tokyo, Kuala Lumpur"
                    className="w-full text-sm border border-slate-200 rounded-lg pl-8 pr-3 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {ALL_DESTINATIONS.map(d => (
                    <button key={d} onClick={() => setForm({ ...form, destination: d })}
                      className="text-xs bg-slate-50 hover:bg-emerald-50 hover:text-emerald-600 text-slate-400 px-2 py-0.5 rounded-full transition-colors">
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">
                  Meeting Venue / Address
                  <span className="text-slate-400 font-normal ml-1">— hotels sorted by proximity</span>
                </label>
                <div className="relative">
                  <Building2 size={13} className="absolute left-3 top-3 text-slate-400" />
                  <input type="text" value={form.venue}
                    onChange={e => setForm({ ...form, venue: e.target.value })}
                    placeholder="e.g. Hong Kong Convention Centre, Wan Chai"
                    className="w-full text-sm border border-slate-200 rounded-lg pl-8 pr-3 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Departure</label>
                  <input type="date" value={form.startDate}
                    onChange={e => setForm({ ...form, startDate: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Return</label>
                  <input type="date" value={form.endDate}
                    onChange={e => setForm({ ...form, endDate: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Purpose</label>
                  <input type="text" value={form.purpose}
                    onChange={e => setForm({ ...form, purpose: e.target.value })}
                    placeholder="e.g. Client meeting"
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Grade</label>
                  <select value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-white">
                    {Object.keys(gradePolicies).map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
              </div>

              <button onClick={handleSearch} disabled={!form.destination.trim()}
                className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 text-white font-semibold text-sm py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                <Sparkles size={15} />
                Find Policy-Compliant Options
                <ArrowRight size={15} />
              </button>
            </div>
          )}

          {/* ── STEP 2: RESULTS ── */}
          {step === 'results' && (
            <div className="space-y-4 fade-in">
              {/* Trip info */}
              <div className="bg-slate-50 rounded-lg px-3 py-2 text-xs space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Singapore → <strong className="text-slate-700">{form.destination}</strong></span>
                  <span className="text-slate-500">{nights} night{nights > 1 ? 's' : ''} · {form.grade}</span>
                </div>
                {form.venue && (
                  <div className="flex items-center gap-1 text-slate-400">
                    <Building2 size={9} />
                    <span>Near {form.venue}</span>
                  </div>
                )}
              </div>

              {/* Data source notice */}
              {!aiLoading && !aiError && (
                <div className="flex items-center gap-2 text-[10px] bg-slate-50 rounded-lg px-3 py-2">
                  {dataSource.flights === 'live' || dataSource.hotels === 'live' ? (
                    <>
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shrink-0" />
                      <span className="text-emerald-600 font-medium">Live data from Amadeus GDS</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-400">Click "Book on Trip.com" to complete booking</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={10} className="text-slate-400 shrink-0" />
                      <span className="text-slate-400">AI-estimated · Add travel dates for live prices</span>
                    </>
                  )}
                </div>
              )}

              {/* AI loading */}
              {aiLoading && (
                <div className="space-y-3 py-2">
                  <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-blue-400 rounded-full dot-1" />
                      <span className="w-2 h-2 bg-blue-400 rounded-full dot-2" />
                      <span className="w-2 h-2 bg-blue-400 rounded-full dot-3" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-blue-700">AI is curating options…</p>
                      <p className="text-[10px] text-blue-500 mt-0.5">
                        Finding policy-compliant options for {form.destination}
                        {form.venue ? ` near ${form.venue}` : ''}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {aiError && (
                <div className="flex items-center justify-between bg-red-50 border border-red-100 rounded-xl p-3">
                  <p className="text-xs text-red-600">{aiError}</p>
                  <button onClick={loadAIOptions}
                    className="flex items-center gap-1 text-xs bg-red-500 text-white px-2.5 py-1.5 rounded-lg hover:bg-red-600">
                    <RefreshCw size={11} /> Retry
                  </button>
                </div>
              )}

              {/* Flights */}
              {!aiLoading && flights.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                      <Plane size={13} className="text-blue-500" /> Recommended Flights
                      {dataSource.flights === 'live'
                        ? <span className="text-[10px] bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded-full flex items-center gap-1"><span className="w-1 h-1 bg-emerald-400 rounded-full" />Live</span>
                        : <span className="text-[10px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full">AI curated</span>
                      }
                    </h3>
                    <a href={tripComFlights} target="_blank" rel="noreferrer"
                      className="flex items-center gap-1 text-[10px] text-blue-500 hover:text-blue-600">
                      Book on Trip.com <ExternalLink size={9} />
                    </a>
                  </div>
                  <div className="space-y-2">
                    {flights.map(f => (
                      <FlightCard key={f.id} flight={f} policy={policy}
                        selected={selectedFlight?.id === f.id}
                        onSelect={() => setSelectedFlight(f)} />
                    ))}
                  </div>
                </div>
              )}

              {/* Hotels */}
              {!aiLoading && hotels.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                      <Hotel size={13} className="text-purple-500" /> Recommended Hotels
                      <span className="text-[10px] text-slate-400 font-normal">Cap S${policy.hotelCapOverseas}/night</span>
                      {dataSource.hotels === 'live'
                        ? <span className="text-[10px] bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded-full flex items-center gap-1"><span className="w-1 h-1 bg-emerald-400 rounded-full" />Live</span>
                        : <span className="text-[10px] bg-purple-100 text-purple-600 px-1.5 py-0.5 rounded-full">AI curated</span>
                      }
                    </h3>
                    <a href={tripComHotels} target="_blank" rel="noreferrer"
                      className="flex items-center gap-1 text-[10px] text-purple-500 hover:text-purple-600">
                      Book on Trip.com <ExternalLink size={9} />
                    </a>
                  </div>
                  <div className="space-y-2">
                    {hotels.map(h => (
                      <HotelCard key={h.id} hotel={h} policy={policy}
                        hasVenue={!!form.venue}
                        selected={selectedHotel?.id === h.id}
                        onSelect={() => setSelectedHotel(h)} />
                    ))}
                  </div>
                </div>
              )}

              {/* Cost summary */}
              {(selectedFlight || selectedHotel) && (
                <div className="bg-slate-50 rounded-xl p-3 text-xs space-y-1.5 fade-in">
                  <p className="font-semibold text-slate-700 mb-2">Reimbursable Cost</p>
                  {selectedFlight && (
                    <div className="flex justify-between text-slate-600">
                      <span>✈ {selectedFlight.airline} {selectedFlight.flight}</span>
                      <span className="font-medium">S${selectedFlight.price}</span>
                    </div>
                  )}
                  {selectedHotel && (
                    <div className="flex justify-between text-slate-600">
                      <span>🏨 {selectedHotel.name} × {nights}n</span>
                      <span className="font-medium">S${hotelCost.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-slate-800 border-t border-slate-200 pt-1.5 mt-1">
                    <span>Total to reimburse</span>
                    <span className="text-emerald-600">S${totalReimbursable.toLocaleString()}</span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button onClick={() => setStep('form')}
                  className="px-4 py-2.5 border border-slate-200 text-slate-500 text-sm font-medium rounded-lg hover:bg-slate-50">
                  Back
                </button>
                <button
                  onClick={() => setStep('done')}
                  disabled={aiLoading || (!selectedFlight && !selectedHotel)}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-100 disabled:text-slate-400 text-white text-sm font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <ThumbsUp size={14} />
                  Confirm & Request Approval
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 3: DONE ── */}
          {step === 'done' && (
            <div className="space-y-4 fade-in">
              <div className="text-center py-4">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 size={28} className="text-emerald-500" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Expense Report Filed</h3>
                <p className="text-xs text-slate-400 mt-1">Ref: EX-{Date.now().toString().slice(-6)} · Pending approval</p>
              </div>

              {/* Summary */}
              <div className="bg-slate-50 rounded-xl p-4 text-xs space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Destination</span>
                  <span className="font-medium text-slate-700">{form.destination}</span>
                </div>
                {form.venue && (
                  <div className="flex justify-between text-slate-600">
                    <span>Venue</span>
                    <span className="font-medium text-slate-700">{form.venue}</span>
                  </div>
                )}
                {selectedFlight && (
                  <div className="flex justify-between text-slate-600">
                    <span>Flight</span>
                    <span className="font-medium text-slate-700">{selectedFlight.airline} {selectedFlight.flight} · S${selectedFlight.price}</span>
                  </div>
                )}
                {selectedHotel && (
                  <div className="flex justify-between text-slate-600">
                    <span>Hotel</span>
                    <span className="font-medium text-slate-700">{selectedHotel.name} · S${hotelCost.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-slate-800 border-t border-slate-200 pt-2 mt-1">
                  <span>Total reimbursable</span>
                  <span className="text-emerald-600">S${totalReimbursable.toLocaleString()}</span>
                </div>
              </div>

              {/* Per diem reminder */}
              <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-100 rounded-xl p-3">
                <Briefcase size={13} className="text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700">
                  Remember to claim your <strong>Per Diem S${(policy.perDiem * nights).toLocaleString()}</strong> via My Expenses after your trip ends.
                </p>
              </div>

              {/* Approval chain */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-1">Approval Progress</p>
                <ApprovalChainView />
              </div>

              <button onClick={onClose}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
