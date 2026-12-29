import { useMemo, useState } from 'react';
import { X, CheckCircle2, MessageCircle, Camera } from 'lucide-react';
import { submitReservation } from '../lib/firebase';

const ROOM_OPTIONS = [
  'The Cedar Balcony Rooms',
  'The Window-Seat Sanctuary',
  'Full Homestead Buyout',
];

const ADD_ONS = [
  'Guided Birding Walk (@birdsofpangot)',
  'Nainital / Kathgodam Pickup',
  'Kumaoni Meal Plan (All Meals)',
];

function getTodayISO() {
  return new Date().toISOString().split('T')[0];
}

function ReservationForm({ initialRoom, onClose }) {
  const today = getTodayISO();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomPreference, setRoomPreference] = useState(initialRoom || ROOM_OPTIONS[0]);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [guestName, setGuestName] = useState('');
  const [whatsapp, setWhatsapp] = useState('+91 ');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const toggleAddOn = (item) => {
    setSelectedAddOns((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!checkIn || !checkOut || nights < 1) {
      setError('Please select valid check-in and check-out dates (minimum 1 night).');
      return;
    }
    if (!guestName.trim() || whatsapp.trim().length < 8 || !email.trim()) {
      setError('Please enter your name, WhatsApp number, and email address.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitReservation({
        checkIn,
        checkOut,
        nights,
        adults: Number(adults),
        children: Number(children),
        roomPreference,
        addOns: selectedAddOns,
        guestName: guestName.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        notes: notes.trim(),
      });
      const waDetails = [
        `Namaste @odiyarhouse! New Stay Request (${result.bookingRef})`,
        `Space: ${roomPreference}`,
        `Dates: ${checkIn} to ${checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})`,
        `Guests: ${adults} Adults, ${children} Children`,
        selectedAddOns.length ? `Add-ons: ${selectedAddOns.join(', ')}` : null,
        `Name: ${guestName.trim()}`,
        `WhatsApp: ${whatsapp.trim()}`,
        notes.trim() ? `Notes: ${notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n');

      window.open(
        `https://wa.me/919105706377?text=${encodeURIComponent(waDetails)}`,
        '_blank',
        'noopener,noreferrer'
      );

      setConfirmation({
        ...result,
        checkIn,
        checkOut,
        nights,
        roomPreference,
        guestName: guestName.trim(),
      });
    } catch (err) {
      setError(err?.message || 'Unable to submit reservation right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    const prefilledMsg = encodeURIComponent(
      `Namaste @odiyarhouse! I just submitted a stay request (${confirmation.bookingRef}) for ${confirmation.roomPreference} from ${confirmation.checkIn} to ${confirmation.checkOut} (${confirmation.nights} nights). Name: ${confirmation.guestName}.`
    );

    return (
      <div className="rounded-sm border border-[#1E241E]/15 bg-[#F6F2EA] p-8">
        <div className="flex items-center gap-3 text-[#3B5B78]">
          <CheckCircle2 className="h-6 w-6" />
          <p className="font-tech-mono">Reservation Request Logged</p>
        </div>

        <h3 className="font-editorial-serif mt-4 text-3xl text-[#1E241E]">
          Reference: {confirmation.bookingRef}
        </h3>
        <p className="mt-2 text-sm text-[#5A6158]">
          Thank you, {confirmation.guestName}. Your request for{' '}
          <strong className="font-medium text-[#1E241E]">{confirmation.roomPreference}</strong> (
          {confirmation.checkIn} to {confirmation.checkOut}, {confirmation.nights}{' '}
          {confirmation.nights === 1 ? 'night' : 'nights'}) is pending host confirmation.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/919105706377?text=${prefilledMsg}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1E241E] px-5 py-2.5 text-xs font-medium tracking-wider text-[#F6F2EA] uppercase hover:bg-[#3B5B78]"
          >
            <MessageCircle className="h-4 w-4" />
            Confirm via WhatsApp
          </a>
          <a
            href="https://www.instagram.com/odiyarhouse/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#1E241E]/25 px-5 py-2.5 text-xs font-medium tracking-wider text-[#1E241E] uppercase hover:border-[#1E241E]"
          >
            <Camera className="h-4 w-4" />
            DM @odiyarhouse
          </a>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="mt-6 text-xs font-medium tracking-wider text-[#5A6158] underline uppercase"
          >
            Close Drawer
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div
          role="alert"
          className="rounded-sm border border-[#8C4A32] bg-[#8C4A32]/10 px-4 py-3 text-xs text-[#8C4A32]"
        >
          {error}
        </div>
      )}

      {/* Dates */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="checkIn" className="font-tech-mono block text-[#5A6158]">
            Check-in
          </label>
          <input
            id="checkIn"
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (checkOut && e.target.value >= checkOut) setCheckOut('');
            }}
            required
            className="mt-1.5 w-full rounded-sm border border-[#1E241E]/20 bg-[#F6F2EA] px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#3B5B78] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="checkOut" className="font-tech-mono block text-[#5A6158]">
            Check-out {nights > 0 && `(${nights} ${nights === 1 ? 'Night' : 'Nights'})`}
          </label>
          <input
            id="checkOut"
            type="date"
            min={checkIn || today}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            required
            className="mt-1.5 w-full rounded-sm border border-[#1E241E]/20 bg-[#F6F2EA] px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#3B5B78] focus:outline-none"
          />
        </div>
      </div>

      {/* Guests & Room */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="adults" className="font-tech-mono block text-[#5A6158]">
            Adults
          </label>
          <input
            id="adults"
            type="number"
            min={1}
            max={10}
            value={adults}
            onChange={(e) => setAdults(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-[#1E241E]/20 bg-[#F6F2EA] px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#3B5B78] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="children" className="font-tech-mono block text-[#5A6158]">
            Children
          </label>
          <input
            id="children"
            type="number"
            min={0}
            max={6}
            value={children}
            onChange={(e) => setChildren(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-[#1E241E]/20 bg-[#F6F2EA] px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#3B5B78] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="roomPreference" className="font-tech-mono block text-[#5A6158]">
            Space
          </label>
          <select
            id="roomPreference"
            value={roomPreference}
            onChange={(e) => setRoomPreference(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-[#1E241E]/20 bg-[#F6F2EA] px-3 py-2.5 text-sm text-[#1E241E] focus:border-[#3B5B78] focus:outline-none"
          >
            {ROOM_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Add-on Experiences */}
      <div>
        <span className="font-tech-mono block text-[#5A6158]">Add-on Experiences</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {ADD_ONS.map((item) => {
            const active = selectedAddOns.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleAddOn(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                  active
                    ? 'bg-[#3B5B78] text-[#F6F2EA]'
                    : 'border border-[#1E241E]/20 text-[#5A6158] hover:border-[#1E241E]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Guest Details */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="guestName" className="font-tech-mono block text-[#5A6158]">
            Full Name
          </label>
          <input
            id="guestName"
            type="text"
            required
            placeholder="Aarav Joshi"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-[#1E241E]/20 bg-[#F6F2EA] px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#3B5B78] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="whatsapp" className="font-tech-mono block text-[#5A6158]">
            WhatsApp (+91)
          </label>
          <input
            id="whatsapp"
            type="tel"
            required
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-[#1E241E]/20 bg-[#F6F2EA] px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#3B5B78] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="font-tech-mono block text-[#5A6158]">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-[#1E241E]/20 bg-[#F6F2EA] px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#3B5B78] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="font-tech-mono block text-[#5A6158]">
          Notes or Arrival Time
        </label>
        <textarea
          id="notes"
          rows={2}
          placeholder="Dietary preferences, birding interests, or Kathgodam train arrival..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="mt-1.5 w-full rounded-sm border border-[#1E241E]/20 bg-[#F6F2EA] px-3.5 py-2.5 text-sm text-[#1E241E] focus:border-[#3B5B78] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-[#1E241E] px-6 py-3.5 text-xs font-medium tracking-wider text-[#F6F2EA] uppercase transition-colors hover:bg-[#3B5B78] disabled:opacity-60"
      >
        {submitting ? 'Logging Reservation...' : 'Request Reservation'}
      </button>
    </form>
  );
}

export default function ReservationDesk({ drawerOpen, initialRoom, onCloseDrawer }) {
  return (
    <>
      {/* Inline Section */}
      <section id="reserve" className="bg-[#F6F2EA] py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <p className="font-tech-mono text-[#8C4A32]">Direct Reservation Desk</p>
          <h2 className="font-editorial-serif mt-3 text-4xl font-normal text-[#1E241E] md:text-5xl">
            Plan Your Stay at 1,980m.
          </h2>
          <p className="mt-3 max-w-[65ch] text-sm text-[#5A6158]">
            We host a small number of guests at a time. Submit your preferred dates below and
            our family will confirm availability directly.
          </p>

          <div className="mt-10 rounded-sm border border-[#1E241E]/15 bg-[#EBE4D6]/55 p-6 md:p-10">
            <ReservationForm initialRoom={initialRoom} />
          </div>
        </div>
      </section>

      {/* Slide-over Booking Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Reserve a Stay at Odiyar House"
          className="fixed inset-0 z-50 flex justify-end bg-[#1A211B]/60 backdrop-blur-xs"
          onClick={onCloseDrawer}
        >
          <div
            className="h-full w-full max-w-xl overflow-y-auto bg-[#F6F2EA] p-6 shadow-2xl md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1E241E]/15 pb-4">
              <div>
                <p className="font-tech-mono text-[#8C4A32]">Odiyar House &amp; Farms</p>
                <h3 className="font-editorial-serif text-2xl text-[#1E241E]">Reserve a Stay</h3>
              </div>
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close reservation drawer"
                className="rounded-full border border-[#1E241E]/20 p-2 text-[#1E241E] hover:bg-[#EBE4D6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <ReservationForm initialRoom={initialRoom} onClose={onCloseDrawer} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
