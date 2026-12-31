# Verdant Path Medical Clinic

React + Vite + Tailwind clinic website with an n8n-connected appointment workflow and staff booking dashboard.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Import [`n8n/verdant-path-bookings-workflow-import.json`](./n8n/verdant-path-bookings-workflow-import.json) into n8n, connect your Google Sheets and Gmail credentials, then add the resulting webhook URLs to `.env` and restart the dev server. The workflow also includes clinic error alerts and 24-hour/1-hour appointment reminders. See [N8N_SETUP.md](./N8N_SETUP.md) for the complete setup, webhook payload, and privacy requirements.

## Routes

- `/` — clinic website and appointment request form
- `/dashboard` — staff booking dashboard linked from the website footer
- `/privacy-policy` and `/accessibility-statement` — legal pages
