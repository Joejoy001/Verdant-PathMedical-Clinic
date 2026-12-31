# n8n booking integration

## Included workflow

The ready-to-import workflow is:

[`n8n/verdant-path-bookings-workflow-import.json`](./n8n/verdant-path-bookings-workflow-import.json)

It contains both endpoints for this build:

```text
Website appointment form
  -> POST /webhook/verdant-path-booking
  -> Google Sheets: append booking row
  -> Gmail: clinic notification + patient confirmation (when email is provided)
  -> Error Trigger: clinic error alert when a workflow step fails
  -> Schedule Trigger (every minute): 24-hour and 1-hour reminders to the patient (when email is provided) and clinic

Staff dashboard (/dashboard)
  -> GET /webhook/verdant-path-bookings-read
  -> Google Sheets: return booking rows as JSON
  -> Require X-Staff-Key before returning data
```

The website does not write to Google Sheets or Gmail directly. n8n owns those integrations. The workflow is imported as **inactive**, and no Google or Gmail credentials are embedded in the file.

## Local instance created for this build

A temporary local n8n **1.82.0** instance was used for validation on port **5678**. The workflow was imported as `Verdant Path — Clinic Bookings` (workflow ID `C59igHw1sKOTD9on`). The local instance has been stopped and the local workflow deactivated so the new reminder schedule cannot run without credentials. The website's ignored `.env` file contains the local preview webhook URLs and a generated local dashboard key in `N8N_DASHBOARD_STAFF_KEY`; neither file is committed.

Before using the integration, complete these steps in the n8n editor:

1. If prompted, finish the owner setup at `/owner/setup`.
2. Connect a Google Sheets OAuth2 credential to **Append booking to Sheet** and **Read bookings from Sheet**.
3. Connect a Gmail OAuth2 credential to **Send clinic notification** and **Send patient confirmation**.
4. Use the local value of `N8N_DASHBOARD_STAFF_KEY` from `.env` in the website dashboard, or replace it with your own secret in both n8n and the local runtime configuration.

The workflow currently stops at the Google Sheets node with `Node does not have any credentials set` until those credentials are connected. The website now requires an explicit `{ "ok": true }` response before showing a successful booking, so an empty n8n error response is not presented as success.

## Google Sheet

- Title: `Verdant Path — Bookings`
- Spreadsheet ID: `1JpaZbhCRzLCcRoXrEAzSlGstmDVbQNDXI3cgWN7tYIE`
- Tab: `Bookings`
- Columns: `Timestamp`, `Submission ID`, `Name`, `Email`, `Phone`, `Specialty`, `Preferred Date`, `Status`, `Notes`, `Appointment Time`, `Appointment Timezone`, `Appointment Datetime (UTC)`, `24h Reminder Status`, `1h Reminder Status`

The sheet currently contains the header row only; no test patient data was added.

## 1. Import and configure the workflow

1. In n8n, open **Workflows → Import from file** and select `n8n/verdant-path-bookings-workflow-import.json`.
2. On all Google Sheets nodes (**Append booking to Sheet**, **Read bookings from Sheet**, **Read bookings for reminders**, **Mark 24-hour reminder sent**, and **Mark 1-hour reminder sent**), select or create a Google Sheets OAuth2 credential with access to the spreadsheet above.
3. On all Gmail nodes (**Send clinic notification**, **Send patient confirmation**, **Send clinic error alert**, **Send 24-hour reminders**, and **Send 1-hour reminders**), select or create a Gmail OAuth2 credential.
4. In n8n's environment settings, set:
   - `CLINIC_NOTIFICATION_EMAIL` — the confirmed clinic inbox for notifications, error alerts, and reminders. The workflow has a fallback address, but you should replace it with your confirmed inbox.
   - `DASHBOARD_STAFF_KEY` — a secret staff key. This is required for the dashboard endpoint; do not put it in the website source or commit it.
5. The appointment form now requires a date and time. It also sends the patient's device time zone; n8n converts that appointment to UTC for the reminder calculations. The schedule checks once per minute and sends each reminder only while its status column is blank. Patient reminders require an email address; clinic reminders are still sent without one.
6. Review the node versions if your n8n instance reports a version mismatch, then activate the workflow. The **Error Trigger** branch sends clinic error alerts; the **Reminder schedule** branch handles both reminder timings.
6. Copy the two **Production** webhook URLs. With the included paths they should end in:

   ```text
   https://your-n8n-instance.example/webhook/verdant-path-booking
   https://your-n8n-instance.example/webhook/verdant-path-bookings-read
   ```

The workflow normalizes n8n's webhook `{ body, headers, query }` request shape, maps the booking fields to the Sheet columns, and returns `{ "bookings": [...] }` for the dashboard.

## 2. Allow website requests

Configure CORS on the n8n webhook/proxy for the website origin. The booking request uses `POST` with `Content-Type: application/json`; the dashboard request uses `GET` with the `X-Staff-Key` header, so the preview/deployment origin and that header must both be allowed.

Do not use a public, unauthenticated dashboard endpoint. Booking data contains patient contact details.

## 3. Website configuration

Copy `.env.example` to `.env` and paste the two Production webhook URLs:

```dotenv
VITE_N8N_BOOKING_WEBHOOK_URL=https://your-n8n-instance.example/webhook/verdant-path-booking
VITE_N8N_READ_WEBHOOK_URL=https://your-n8n-instance.example/webhook/verdant-path-bookings-read
VITE_BOOKINGS_SHEET_URL=https://docs.google.com/spreadsheets/d/1JpaZbhCRzLCcRoXrEAzSlGstmDVbQNDXI3cgWN7tYIE/edit
```

Restart the Vite dev server after changing `.env`. Do not commit `.env`; webhook URLs can contain secrets.

The website's appointment payload is:

```json
{
  "id": "a-generated-reference",
  "timestamp": "2026-12-28T17:30:00.000Z",
  "name": "Patient name",
  "email": "patient@example.com",
  "phone": "+46 70 123 45 67",
  "specialty": "Primary Care",
  "preferred_date": "2026-12-30",
  "preferred_time": "09:00",
  "preferred_timezone": "Africa/Lagos",
  "status": "new",
  "notes": ""
}
```

## 4. Test

1. Submit the appointment form on the website.
2. Confirm one new row appears in the Google Sheet.
3. Confirm the clinic notification and patient confirmation arrive in Gmail.
4. Confirm the new appointment-time, time-zone, UTC timestamp, and reminder-status columns are populated as expected.
5. Test the 24-hour and 1-hour reminder branches with non-real data in a non-production n8n instance; do not use real patient details for testing.
6. Open **Staff dashboard** in the website footer, enter the staff key configured in n8n, and confirm the new row appears.
7. Test an invalid staff key and confirm the read webhook returns `403` without booking data.

The revised 26-node workflow JSON has been syntax-, connection-, and JavaScript-validated, imported, and activation-checked in the local n8n 1.82.0 runtime. Isolated tests covered time-zone conversion, both reminder timings, recipient selection, duplicate prevention, and error-alert preparation. Unauthorized dashboard requests return `403` without reading the Sheet. A fake booking reached the expected missing-Google-credential stop; no real Sheet row or email was created. Google Sheets and Gmail delivery and the scheduled reminders must be retested after connecting credentials in your n8n instance.

## Privacy

Keep the dashboard behind the n8n staff-key check, use HTTPS, and do not deploy an open read endpoint. Review the clinic's privacy policy when changing the storage or email providers.
