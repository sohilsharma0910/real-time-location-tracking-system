# Real-Time Location Tracking System

A lightweight, real-time device location tracking web application powered by **Node.js**, **Express**, **Socket.IO**, and **Leaflet.js** with OpenStreetMap tiles. Connected clients stream their live GPS coordinates via the browser Geolocation API and view active devices updating simultaneously on an interactive map.

## Features

- **Live Multi-Device Tracking**: Broadcasts real-time latitude and longitude coordinates across all connected clients over WebSockets using Socket.IO.
- **Interactive Map View**: Renders an interactive full-viewport map via Leaflet.js and OpenStreetMap.
- **High-Accuracy Geolocation**: Uses `navigator.geolocation.watchPosition` with `enableHighAccuracy: true`, `maximumAge: 0`, and a `2500ms` timeout for responsive, uncached position updates.
- **Automatic Marker Lifecycle**: Creates a unique map marker per connected socket ID, smoothly updates coordinates as devices move, and removes markers immediately upon disconnect.
- **Graceful Error Handling**: Handles unsupported browsers and geolocation errors (`PERMISSION_DENIED`, `POSITION_UNAVAILABLE`, and `TIMEOUT`).

## Tech Stack

- **Backend**: Node.js, Express (`^4.19.2`), Socket.IO (`^4.7.5`)
- **Templating**: EJS (`^3.1.10`)
- **Frontend**: Vanilla JavaScript, CSS3, Leaflet (`1.9.4`), OpenStreetMap Tile Layer
- **Dev Tooling**: Nodemon (`^3.1.4`)

## Project Structure

```text
real-time-location-tracking-system/
├── public/
│   ├── css/
│   │   └── style.css       # Full-viewport map and layout styles
│   └── js/
│       └── script.js       # Geolocation watcher, Socket.IO client, and Leaflet markers
├── views/
│   └── index.ejs           # Main HTML template with Leaflet and Socket.IO scripts
├── .gitignore
├── index.js                # Express & Socket.IO server entry point
├── LICENSE                 # MIT License
├── package.json
└── package-lock.json
```

## How It Works

1. The browser loads the page served by Express (`GET /`) and opens a Socket.IO connection to the server.
2. The client watches the device's coordinates via `navigator.geolocation.watchPosition` and emits `send-location` with `{ latitude, longitude }`.
3. The server receives `send-location` and broadcasts `receive-location` with `{ id: socket.id, latitude, longitude }` to all connected clients.
4. Each client either creates a new Leaflet marker for `id` or updates the existing marker position via `setLatLng`, centering the map on the latest update.
5. When a client disconnects, the server emits `user-disconnected` with `socket.id`, and connected browsers remove that user's marker from the map.

### Socket.IO Events

| Event | Direction | Payload | Description |
| :--- | :--- | :--- | :--- |
| `send-location` | Client -> Server | `{ latitude, longitude }` | Sends updated device coordinates from the browser. |
| `receive-location` | Server -> Clients | `{ id, latitude, longitude }` | Broadcasts a client's socket ID and coordinates to all viewers. |
| `user-disconnected` | Server -> Clients | `socketId` | Notifies clients to remove the marker for a disconnected user. |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm (included with Node.js)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/sohilsharma0910/real-time-location-tracking-system.git
   cd real-time-location-tracking-system
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

### Running the Application

Start the production server:

```bash
npm start
```

Or run in development mode with auto-reload via Nodemon:

```bash
npm run dev
```

By default, the server listens on port `8000` (or the `PORT` environment variable if set). Open your browser and navigate to:

```text
http://localhost:8000
```

> **Note:** Modern browsers require a secure context (**HTTPS** or `localhost`) to grant access to the Geolocation API. Make sure location permissions are allowed in your browser when prompted.

## Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `8000` | Port on which the HTTP and Socket.IO server listens. |

## License

This project is licensed under the [MIT License](LICENSE).
