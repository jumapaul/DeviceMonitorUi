# NetWatch — Frontend

A React + TypeScript dashboard for the NetWatch Network Device Monitoring Service.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Dev server and build tool |
| CSS Variables | Theming and design tokens |

---

## Getting Started

```bash
npm install
npm run dev       # starts on http://localhost:5173
npm run build     # production build
```

Make sure the Spring Boot backend is running on `http://localhost:8080` before starting the frontend.

---

## Pages

### All Devices — `/`
The main dashboard. Shows a stats bar with total, online, offline, degraded, and stale device counts. Lists all registered devices in a table with their current status, IP address, location, last report timestamp, and stale indicator. Auto-refreshes every 30 seconds. Click any row to view device details.

### Register Device — `+ Register`
Form to register a new network device. Fields: Device ID, Name, Type (dropdown), IP Address, and Location. Redirects to the device list on success.

### Submit Report — `Submit Report`
Form to submit a status report for a device. Select a device from the dropdown, choose a status (ONLINE, OFFLINE, DEGRADED), and optionally add a diagnostic message. When navigated to from a device detail page, the device is pre-selected and the dropdown is locked.

### Device Detail
Shows full metadata for a single device alongside its 20 most recent status reports in reverse chronological order. Includes a stale indicator and a button to submit a report directly for that device.

---

## Connecting to the Backend

The base URL is set in `src/services/api.ts`:

```ts
const BASE_URL = 'http://localhost:8080/api/v1';
```

Update this if your backend runs on a different host or port. The backend must have CORS enabled for `http://localhost:5173`.

![No device registered](images/one.png)
![Register device page](images/two.png)
![Devices](images/three.png)
![With no report](images/four.png)
![With report](images/five.png)
![With last report time](images/six.png)