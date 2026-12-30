import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const SPORTS = {
  turf: {
    name: "Turf",
    note: "Football and box cricket",
    options: ["5-a-side", "7-a-side"],
    optionLabel: "Pitch size",
    price: { "5-a-side": 900, "7-a-side": 1300 },
    maxPlayers: { "5-a-side": 12, "7-a-side": 16 },
    extras: [
      { id: "ball", name: "Football", price: 100 },
      { id: "bibs", name: "Bibs (set of 14)", price: 150 },
      { id: "kit", name: "Cricket kit", price: 250 },
    ],
  },
  pickleball: {
    name: "Pickleball",
    note: "Singles and doubles",
    options: ["Court 1", "Court 2", "Court 3"],
    optionLabel: "Court number",
    price: { "Court 1": 500, "Court 2": 500, "Court 3": 500 },
    maxPlayers: { "Court 1": 4, "Court 2": 4, "Court 3": 4 },
    extras: [
      { id: "paddles", name: "Paddles (pair)", price: 150 },
      { id: "balls", name: "Balls (pack of 3)", price: 100 },
    ],
  },
};

// Hourly slots from 6 AM to 11 PM. Evenings cost more.
const PERIODS = [
  { name: "Morning", hours: [6, 7, 8, 9, 10, 11] },
  { name: "Afternoon", hours: [12, 13, 14, 15, 16] },
  { name: "Evening, peak rate (+₹200)", hours: [17, 18, 19, 20, 21, 22] },
];
const PEAK_FROM = 17;
const PEAK_EXTRA = 200;
const MAX_HOURS = 3;

const DAYS = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  d.setHours(0, 0, 0, 0);
  return d;
});

const time = (h) => `${h % 12 || 12} ${h % 24 < 12 ? "AM" : "PM"}`;
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turf-lit";
const chip = (on) =>
  `rounded-md border px-4 py-2 text-sm font-medium transition-colors ${focus} ${
    on ? "border-turf bg-turf text-cream-chalk" : "border-cream-muted bg-cream-chalk text-ink hover:border-turf-lit"
  }`;

function Section({ title, hint, children }) {
  return (
    <section className="border-t border-cream-muted py-6">
      <h2 className="font-jost text-xl font-semibold">{title}</h2>
      {hint && <p className="mt-1 text-sm text-ink/70">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

// Reads /booking/turf or /booking/pickleball. Anything else falls back to turf.
const toSportKey = (value) => (value === "pickle" || value === "pickleball" ? "pickleball" : "turf");
const defaultPlayers = { turf: 10, pickleball: 4 };

const Booking = ({
  bookedSlots = [8, 18, 19], // replace with availability from your API
  onPreOrderFood = (booking) => console.log("Pre-order food", booking),
  onBook = (booking) => console.log("Book", booking),
}) => {
  const { sport: sportParam } = useParams();
  const navigate = useNavigate();
  const sport = toSportKey(sportParam);
  const [prevSport, setPrevSport] = useState(sport);
  const [option, setOption] = useState(() => SPORTS[sport].options[0]);
  const [day, setDay] = useState(0);
  const [slots, setSlots] = useState([]);
  const [players, setPlayers] = useState(() => defaultPlayers[sport]);
  const [extras, setExtras] = useState([]);
  const [notes, setNotes] = useState("");

  const court = SPORTS[sport];
  const maxPlayers = court.maxPlayers[option];
  const isTaken = (h) => bookedSlots.includes(h) || (day === 0 && h <= new Date().getHours());

  // Reset sport-specific choices whenever the URL switches sport
  if (sport !== prevSport) {
    setPrevSport(sport);
    setOption(SPORTS[sport].options[0]);
    setPlayers(defaultPlayers[sport]);
    setSlots([]);
    setExtras([]);
  }

  const changeOption = (value) => {
    setOption(value);
    setPlayers((p) => Math.min(p, court.maxPlayers[value]));
  };

  // Keeps the selection as one continuous block of up to MAX_HOURS
  const toggleSlot = (h) => {
    setSlots((current) => {
      if (current.includes(h)) {
        return h === current[0] || h === current[current.length - 1] ? current.filter((x) => x !== h) : [h];
      }
      const next = [...current, h].sort((a, b) => a - b);
      const continuous = next[next.length - 1] - next[0] === next.length - 1;
      return continuous && next.length <= MAX_HOURS ? next : [h];
    });
  };

  const courtCost = slots.reduce((sum, h) => sum + court.price[option] + (h >= PEAK_FROM ? PEAK_EXTRA : 0), 0);
  const extrasCost = court.extras.filter((e) => extras.includes(e.id)).reduce((sum, e) => sum + e.price, 0);
  const total = slots.length ? courtCost + extrasCost : 0;
  const ready = slots.length > 0;
  const booking = { sport, option, date: DAYS[day], slots, players, extras, notes, total };

  return (
    <main className="min-h-screen bg-cream-chalk font-inter text-ink mt-12">
      <header className="px-4 py-6 sm:py-8 text-cream-chalk">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-jost text-3xl font-bold text-turf-deep sm:text-4xl">Book your game</h1>
          <p className="mt-2 text-turf">Pick a court, grab your hours and bring your team.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {Object.entries(SPORTS).map(([key, s]) => (
              <button
                key={key}
                type="button"
                aria-pressed={sport === key}
                onClick={() => navigate(`/booking/${key}`, { replace: true })}
                className={`rounded-lg border-2 p-3 text-left sm:p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream-chalk ${
                  sport === key ? "border-volt bg-turf" : "border-turf-lit hover:bg-cream"
                }`}
              >
                <span className={`block font-jost text-xl font-semibold sm:text-2xl ${sport === key ? "text-volt" : "text-turf-lit"}`}>{s.name}</span>
                <span className={`mt-1 block text-sm ${sport === key ? "text-cream-muted" : "text-ink"}`}>{s.note}</span>
                <span className={`mt-4 block text-sm font-medium ${sport === key ? "text-cream-muted" : "text-ink"}`}>From {rupees(Math.min(...Object.values(s.price)))}/hr</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 pb-8">
        <div className="py-6">
          <h2 className="mb-3 font-jost text-xl font-semibold">{court.optionLabel}</h2>
          <div className="flex flex-wrap gap-2">
            {court.options.map((o) => (
              <button key={o} type="button" aria-pressed={option === o} onClick={() => changeOption(o)} className={chip(option === o)}>
                {o}, {rupees(court.price[o])}/hr
              </button>
            ))}
          </div>
        </div>

        <Section title="Date">
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
            {DAYS.map((d, i) => (
              <button key={i} type="button" aria-pressed={day === i} onClick={() => { setDay(i); setSlots([]); }} className={`${chip(day === i)} !px-1`}>
                <span className="block text-xs">{i === 0 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                <span className="block font-jost text-lg">{d.getDate()}</span>
              </button>
            ))}
          </div>
        </Section>

        <Section title="Time slots" hint={`Choose up to ${MAX_HOURS} back-to-back hours.`}>
          {PERIODS.map((p) => (
            <div key={p.name} className="mb-4">
              <h3 className="mb-2 text-sm font-medium text-espresso">{p.name}</h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {p.hours.map((h) => (
                  <button
                    key={h}
                    type="button"
                    disabled={isTaken(h)}
                    aria-pressed={slots.includes(h)}
                    onClick={() => toggleSlot(h)}
                    className={`${chip(slots.includes(h))} disabled:cursor-not-allowed disabled:bg-cream disabled:text-ink/40 disabled:line-through disabled:hover:border-cream-muted`}
                  >
                    {time(h)} to {time(h + 1)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Section title="Players" hint={`Up to ${maxPlayers} on this court.`}>
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Remove a player" disabled={players <= 2} onClick={() => setPlayers(players - 1)} className={`${chip(false)} disabled:opacity-40`}>−</button>
            <span className="w-8 text-center font-jost text-2xl font-semibold" aria-live="polite">{players}</span>
            <button type="button" aria-label="Add a player" disabled={players >= maxPlayers} onClick={() => setPlayers(players + 1)} className={`${chip(false)} disabled:opacity-40`}>+</button>
          </div>
        </Section>

        <Section title="Rent equipment" hint="Optional, charged once per booking.">
          <div className="flex flex-wrap gap-2">
            {court.extras.map((e) => {
              const on = extras.includes(e.id);
              return (
                <button key={e.id} type="button" aria-pressed={on} className={chip(on)}
                  onClick={() => setExtras(on ? extras.filter((x) => x !== e.id) : [...extras, e.id])}>
                  {e.name}, {rupees(e.price)}
                </button>
              );
            })}
          </div>
        </Section>

        <Section title="Note for the venue">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            maxLength={200}
            aria-label="Note for the venue"
            placeholder="Anything we should set up before you arrive? (optional)"
            className={`w-full rounded-md border border-cream-muted bg-white p-3 text-sm ${focus}`}
          />
        </Section>
      </div>

      <footer className="sticky bottom-0 border-t border-cream-muted bg-cream px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div aria-live="polite">
            <p className="font-jost text-2xl font-bold">{rupees(total)}</p>
            <p className="text-sm">
              {ready
                ? `${court.name}, ${option}, ${DAYS[day].toLocaleDateString("en-IN", { day: "numeric", month: "short" })}, ${time(slots[0])} to ${time(slots[slots.length - 1] + 1)}`
                : "Select a time slot to continue"}
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" disabled={!ready} onClick={() => onPreOrderFood(booking)}
              className={`flex-1 rounded-md leading-none border-2 border-turf px-5 py-3 font-semibold sm:py-1 text-turf disabled:opacity-40 ${focus}`}>
              Pre-order food
            </button>
            <button type="button" disabled={!ready} onClick={() => onBook(booking)}
              className={`flex-1 rounded-md border-2 border-turf-deep bg-volt px-6 py-3 font-semibold sm:py-1 text-turf-deep disabled:opacity-40 ${focus}`}>
              Book court
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Booking;