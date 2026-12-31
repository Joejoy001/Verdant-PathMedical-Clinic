export interface BookingInput {
  name: string;
  email: string;
  phone: string;
  specialty: string;
  preferred_date: string;
  preferred_time: string;
}

export interface Booking extends BookingInput {
  id: string;
  timestamp: string;
  preferred_timezone: string;
  appointment_datetime?: string;
  status: string;
  notes: string;
}

type BookingRow = Record<string, unknown>;

const bookingWebhookUrl = (
  import.meta.env.VITE_N8N_BOOKING_WEBHOOK_URL ?? ""
).trim();
const bookingsReadWebhookUrl = (
  import.meta.env.VITE_N8N_READ_WEBHOOK_URL ?? ""
).trim();

export function isBookingFormConfigured() {
  return Boolean(bookingWebhookUrl);
}

export function isDashboardConfigured() {
  return Boolean(bookingsReadWebhookUrl);
}
export const bookingsSheetUrl = (
  import.meta.env.VITE_BOOKINGS_SHEET_URL ?? ""
).trim();

function makeId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `VP-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function submitBooking(input: BookingInput): Promise<Booking> {
  if (!bookingWebhookUrl) {
    throw new Error(
      "Online booking is not connected yet. Please call the clinic or try again later."
    );
  }

  const appointmentDate = new Date(
    `${input.preferred_date}T${input.preferred_time}:00`
  );
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(input.preferred_date) ||
    !/^\d{2}:\d{2}$/.test(input.preferred_time) ||
    Number.isNaN(appointmentDate.getTime())
  ) {
    throw new Error("Please enter a valid appointment date and time.");
  }

  const preferredTimezone =
    (typeof Intl !== "undefined" &&
      Intl.DateTimeFormat().resolvedOptions().timeZone) ||
    "UTC";

  const booking: Booking = {
    id: makeId(),
    timestamp: new Date().toISOString(),
    ...input,
    preferred_timezone: preferredTimezone,
    status: "new",
    notes: "",
  };

  let response: Response;
  try {
    response = await fetch(bookingWebhookUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(booking),
    });
  } catch {
    throw new Error(
      "We couldn't reach the booking service. Check your connection and try again."
    );
  }

  if (!response.ok) {
    throw new Error(
      `The booking service returned ${response.status}. Please try again or call the clinic.`
    );
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error(
      "The booking service did not confirm the request. Please try again or call the clinic."
    );
  }

  if (!isRecord(result) || result.ok !== true) {
    throw new Error(
      "The booking service could not confirm the request. Please try again or call the clinic."
    );
  }

  return booking;
}

function isRecord(value: unknown): value is BookingRow {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function extractRows(data: unknown): BookingRow[] {
  if (Array.isArray(data)) {
    return data.filter(isRecord);
  }

  if (isRecord(data)) {
    for (const key of ["bookings", "rows", "data", "value"]) {
      const value = data[key];
      if (Array.isArray(value)) {
        return value.filter(isRecord);
      }
    }
  }

  throw new Error(
    "The dashboard service must return an array of booking objects, or an object containing a bookings array."
  );
}

function pick(row: BookingRow, keys: string[]): string {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
    if (typeof value === "number") {
      return String(value);
    }
  }
  return "";
}

function normalizeBooking(row: BookingRow, index: number): Booking | null {
  const name = pick(row, ["name", "Name", "full_name", "Full Name"]);
  const email = pick(row, ["email", "Email"]);
  const phone = pick(row, ["phone", "Phone", "phone_number", "Phone Number"]);

  if (!name && !email && !phone) {
    return null;
  }

  return {
    id:
      pick(row, ["id", "submission_id", "Submission ID", "submissionId"]) ||
      `booking-${index + 1}`,
    timestamp: pick(row, [
      "timestamp",
      "Timestamp",
      "created_at",
      "Created At",
      "submitted_at",
    ]),
    name,
    email,
    phone,
    specialty: pick(row, ["specialty", "Specialty"]),
    preferred_date: pick(row, [
      "preferred_date",
      "Preferred Date",
      "preferredDate",
    ]),
    preferred_time: pick(row, [
      "preferred_time",
      "Preferred Time",
      "Appointment Time",
      "appointment_time",
    ]),
    preferred_timezone: pick(row, [
      "preferred_timezone",
      "Appointment Timezone",
      "appointment_timezone",
      "Time Zone",
    ]),
    appointment_datetime: pick(row, [
      "appointment_datetime",
      "Appointment Datetime (UTC)",
      "Appointment Datetime",
    ]),
    status: pick(row, ["status", "Status"]) || "new",
    notes: pick(row, ["notes", "Notes"]),
  };
}

export async function fetchBookings(staffKey: string): Promise<Booking[]> {
  if (!bookingsReadWebhookUrl) {
    throw new Error(
      "The dashboard read webhook is not configured yet. Add VITE_N8N_READ_WEBHOOK_URL to your local .env file."
    );
  }

  const key = staffKey.trim();
  if (!key) {
    throw new Error("Enter your staff access key.");
  }

  let response: Response;
  try {
    response = await fetch(bookingsReadWebhookUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "X-Staff-Key": key,
      },
      cache: "no-store",
    });
  } catch {
    throw new Error(
      "We couldn't reach the dashboard service. Check your connection and try again."
    );
  }

  if (response.status === 401 || response.status === 403) {
    throw new Error(
      "Staff access was denied. Check the access key and the n8n webhook authorization."
    );
  }
  if (!response.ok) {
    throw new Error(`The dashboard service returned ${response.status}.`);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new Error("The dashboard service returned an invalid JSON response.");
  }

  return extractRows(data)
    .map(normalizeBooking)
    .filter((booking): booking is Booking => booking !== null)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}
