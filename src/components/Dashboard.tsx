import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CalendarDays,
  ClipboardList,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  bookingsSheetUrl,
  fetchBookings,
  isDashboardConfigured,
  type Booking,
} from "../booking";
import { CLINIC } from "../data";

function formatDate(value: string) {
  if (!value) return "Not provided";
  const date = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value
  );
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    ...(value.includes("T") ? { timeStyle: "short" as const } : {}),
  }).format(date);
}

function formatAppointment(booking: Booking) {
  const date = formatDate(booking.preferred_date);
  if (!booking.preferred_time) return date;

  const timeZone = booking.preferred_timezone
    ? ` (${booking.preferred_timezone})`
    : "";
  return `${date} at ${booking.preferred_time}${timeZone}`;
}

function statusClass(status: string) {
  const value = status.toLowerCase();
  if (value === "new") return "bg-accent text-primary";
  if (value === "confirmed") return "bg-green-100 text-green-800";
  if (value === "cancelled") return "bg-destructive/10 text-destructive";
  return "bg-muted text-muted-foreground";
}

export function Dashboard({ onBack }: { onBack: () => void }) {
  const [staffKey, setStaffKey] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const load = async (key: string) => {
    setLoading(true);
    setError("");
    try {
      const rows = await fetchBookings(key);
      setBookings(rows);
      setLoaded(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!staffKey.trim()) {
      setError("Enter your staff access key.");
      return;
    }
    void load(staffKey);
  };

  const statuses = useMemo(
    () => Array.from(new Set(bookings.map((booking) => booking.status))).sort(),
    [bookings]
  );

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return bookings.filter((booking) => {
      const matchesStatus =
        statusFilter === "all" || booking.status === statusFilter;
      const matchesSearch =
        !search ||
        [booking.name, booking.email, booking.phone, booking.specialty, booking.id]
          .join(" ")
          .toLowerCase()
          .includes(search);
      return matchesStatus && matchesSearch;
    });
  }, [bookings, query, statusFilter]);

  const newCount = bookings.filter(
    (booking) => booking.status.toLowerCase() === "new"
  ).length;
  const today = new Date().toISOString().slice(0, 10);
  const upcomingCount = bookings.filter(
    (booking) => booking.preferred_date && booking.preferred_date >= today
  ).length;

  return (
    <main className="min-h-screen bg-background px-5 py-8 text-foreground sm:px-8 lg:px-[60px] lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to website
          </button>
          <span className="text-sm font-semibold">{CLINIC.name}</span>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold">Staff workspace</p>
            <h1 className="mt-3 text-4xl font-medium tracking-[-.04em] sm:text-6xl">
              Booking dashboard
            </h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Website appointment requests, synced through n8n to Google Sheets.
            </p>
          </div>
          {loaded && (
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => void load(staffKey)}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold disabled:opacity-60"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                {loading ? "Refreshing…" : "Refresh"}
              </button>
              {bookingsSheetUrl && (
                <a
                  href={bookingsSheetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Open Google Sheet
                </a>
              )}
            </div>
          )}
        </div>

        {!isDashboardConfigured() ? (
          <section className="mt-12 rounded-[28px] border border-border bg-provider-panel p-8 sm:p-10">
            <ShieldCheck className="h-10 w-10 text-primary" />
            <h2 className="!text-3xl">Connect the dashboard webhook</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Add <code>VITE_N8N_READ_WEBHOOK_URL</code> to your local{" "}
              <code>.env</code> file and restart the dev server. The n8n read
              webhook must return booking rows as JSON and require the{" "}
              <code>X-Staff-Key</code> header.
            </p>
            {bookingsSheetUrl && (
              <a
                href={bookingsSheetUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-full border border-border px-5 py-3 text-sm font-semibold"
              >
                Open the bookings Google Sheet
              </a>
            )}
          </section>
        ) : !loaded ? (
          <section className="mt-12 rounded-[28px] border border-border bg-provider-panel p-8 sm:p-10">
            <ShieldCheck className="h-10 w-10 text-primary" />
            <h2 className="!text-3xl">Staff access</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Enter the staff key required by your n8n read webhook. The key is
              sent only with the dashboard request and is not saved in the
              browser.
            </p>
            <form onSubmit={onSubmit} className="mt-8 max-w-xl">
              <label htmlFor="staff-key" className="text-sm font-semibold">
                Staff access key
              </label>
              <input
                id="staff-key"
                type="password"
                autoComplete="current-password"
                value={staffKey}
                onChange={(event) => setStaffKey(event.target.value)}
                className="mt-3 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary"
                placeholder="Enter staff key"
              />
              <button
                type="submit"
                disabled={loading}
                className="mt-4 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:opacity-60"
              >
                {loading ? "Opening…" : "Open dashboard"}
              </button>
            </form>
            {error && (
              <p role="alert" className="mt-5 text-sm text-destructive">
                {error}
              </p>
            )}
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Privacy note: the n8n webhook must validate this key. Do not deploy
              an open endpoint that exposes patient booking details.
            </p>
          </section>
        ) : (
          <>
            {error && (
              <p
                role="alert"
                className="mt-8 rounded-2xl bg-destructive/10 p-4 text-sm text-destructive"
              >
                {error}
              </p>
            )}

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[24px] border border-border bg-provider-panel p-6">
                <ClipboardList className="h-5 w-5 text-primary" />
                <p className="mt-4 text-3xl font-semibold">{bookings.length}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Total requests
                </p>
              </div>
              <div className="rounded-[24px] border border-border bg-provider-panel p-6">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <p className="mt-4 text-3xl font-semibold">{newCount}</p>
                <p className="mt-1 text-sm text-muted-foreground">New requests</p>
              </div>
              <div className="rounded-[24px] border border-border bg-provider-panel p-6">
                <CalendarDays className="h-5 w-5 text-primary" />
                <p className="mt-4 text-3xl font-semibold">{upcomingCount}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Upcoming preferred dates
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  aria-label="Search bookings"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search name, email, phone or reference"
                  className="w-full rounded-full border border-border bg-provider-panel py-3 pl-11 pr-4 text-sm outline-none focus:border-primary"
                />
              </div>
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-full border border-border bg-provider-panel px-4 py-3 text-sm outline-none focus:border-primary"
              >
                <option value="all">All statuses</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-8 rounded-[28px] border border-border bg-provider-panel p-10 text-center">
                <ClipboardList className="mx-auto h-10 w-10 text-primary" />
                <h2 className="!text-2xl">No bookings found</h2>
                <p className="mt-3 text-muted-foreground">
                  {bookings.length === 0
                    ? "New website requests will appear here after the n8n sync."
                    : "Try a different search or status filter."}
                </p>
              </div>
            ) : (
              <div className="mt-8 overflow-x-auto rounded-[24px] border border-border bg-provider-panel">
                <table className="w-full min-w-[960px] text-left text-sm">
                  <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Patient</th>
                      <th className="px-5 py-4 font-semibold">Contact</th>
                      <th className="px-5 py-4 font-semibold">Specialty</th>
                      <th className="px-5 py-4 font-semibold">Appointment</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 font-semibold">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filtered.map((booking) => (
                      <tr key={booking.id} className="align-top">
                        <td className="px-5 py-4">
                          <p className="font-semibold">{booking.name || "—"}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {booking.id.slice(0, 8).toUpperCase()}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          {booking.email && (
                            <a
                              href={`mailto:${booking.email}`}
                              className="block hover:underline"
                            >
                              {booking.email}
                            </a>
                          )}
                          {booking.phone && (
                            <a
                              href={`tel:${booking.phone}`}
                              className="mt-1 block text-muted-foreground hover:underline"
                            >
                              {booking.phone}
                            </a>
                          )}
                        </td>
                        <td className="px-5 py-4">{booking.specialty || "—"}</td>
                        <td className="px-5 py-4">
                          {formatAppointment(booking)}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClass(
                              booking.status
                            )}`}
                          >
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-muted-foreground">
                          {formatDate(booking.timestamp)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
