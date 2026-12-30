import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Sample data. Pass the logged-in user and their bookings from your API.
const SAMPLE_USER = { name: "Player Name", email: "player@example.com", phone: "+91 00000 00000" };
const SAMPLE_BOOKINGS = [
  { id: "B103", sport: "turf", court: "5-a-side", date: "2027-01-09", time: "7 PM to 8 PM", total: 1100, status: "upcoming", food: ["2 × Cold coffee", "1 × Peri peri fries"] },
  { id: "B102", sport: "pickleball", court: "Court 2", date: "2026-12-20", time: "7 AM to 8 AM", total: 500, status: "completed", food: [] },
  { id: "B101", sport: "turf", court: "7-a-side", date: "2026-12-06", time: "6 PM to 8 PM", total: 3000, status: "cancelled", food: [] },
];
const NAMES = { turf: "Turf", pickleball: "Pickleball" };
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turf-lit";
const outline = `rounded-md border-2 border-turf px-4 py-1.5 text-sm font-semibold text-turf ${focus}`;
const formatDate = (d) =>
  new Date(`${d}T00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

const Account = ({
  user = SAMPLE_USER,
  initialBookings = SAMPLE_BOOKINGS,
  onCancel = (id) => console.log("Cancel booking", id),
  onLogout = () => console.log("Log out"),
}) => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("upcoming");
  const [bookings, setBookings] = useState(initialBookings);
  const [confirmId, setConfirmId] = useState(null);

  const shown = bookings.filter((b) => (tab === "upcoming" ? b.status === "upcoming" : b.status !== "upcoming"));

  const logout = () => {
    onLogout();
    navigate("/login", { replace: true });
  };

  const cancel = (id) => {
    onCancel(id);
    setBookings((list) => list.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)));
    setConfirmId(null);
  };

  return (
    <main className="min-h-screen bg-cream-chalk pt-12 font-inter text-ink">
      <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
        <header className="flex flex-wrap items-center gap-4 rounded-lg bg-turf-deep p-4 sm:p-5 text-cream-chalk">
          <div aria-hidden="true" className="flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full bg-volt font-jost text-2xl font-bold text-turf-deep">
            {user.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <h1 className="font-jost text-xl font-bold sm:text-2xl">{user.name}</h1>
            <p className="break-words text-sm text-cream-muted">{user.email}</p>
            <p className="text-sm text-cream-muted">{user.phone}</p>
          </div>
          <button type="button" onClick={logout}
            className="ml-auto shrink-0 rounded-md border-2 border-cream-muted px-4 py-1.5 text-sm font-semibold text-cream-chalk hover:bg-turf focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt">
            Log out
          </button>
        </header>

        <h2 className="mt-8 font-jost text-xl font-semibold">My bookings</h2>
        <div className="mt-3 flex gap-6 border-b border-cream-muted">
          {[["upcoming", "Upcoming"], ["history", "History"]].map(([key, label]) => (
            <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}
              className={`-mb-px border-b-2 pb-2 font-medium ${focus} ${tab === key ? "border-turf text-turf" : "border-transparent text-ink/60"}`}>
              {label}
            </button>
          ))}
        </div>

        {shown.length === 0 && (
          <div className="py-10 text-center">
            <p className="mb-4">{tab === "upcoming" ? "No upcoming bookings." : "No past bookings yet."}</p>
            <Link to="/booking/turf" className={outline}>Book a court</Link>
          </div>
        )}

        <ul className="divide-y divide-cream-muted">
          {shown.map((b) => (
            <li key={b.id} className="py-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-jost text-lg font-semibold">{NAMES[b.sport]}, {b.court}</h3>
                  <p className="text-sm">{formatDate(b.date)}, {b.time}</p>
                  {b.food.length > 0 && <p className="mt-1 text-sm text-espresso">Food: {b.food.join(", ")}</p>}
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{b.total.toLocaleString("en-IN")}</p>
                  {tab === "history" && <p className="text-sm capitalize text-ink/60">{b.status}</p>}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {b.status !== "upcoming" ? (
                  <Link to={`/booking/${b.sport}`} className={outline}>Book again</Link>
                ) : confirmId === b.id ? (
                  <>
                    <span className="text-sm">Cancel this booking?</span>
                    <button type="button" onClick={() => cancel(b.id)} className={`rounded-md bg-espresso px-4 py-2 text-sm font-semibold text-white ${focus}`}>Yes, cancel</button>
                    <button type="button" onClick={() => setConfirmId(null)} className={outline}>Keep it</button>
                  </>
                ) : (
                  <>
                    <Link to="/cafe" state={{ bookingId: b.id }} className={outline}>Add food</Link>
                    <button type="button" onClick={() => setConfirmId(b.id)} className={`px-3 py-2 text-sm font-semibold text-espresso ${focus}`}>Cancel booking</button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default Account;