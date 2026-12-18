# TrafficFlowX – Smart Traffic & Emergency Management

A full-stack MERN application for traffic monitoring, incident reporting, route planning, adaptive signal simulation, and emergency green-corridor coordination.

## Technology
- MongoDB + Mongoose
- Express.js + Node.js
- React + Vite
- JWT authentication and role-based authorization
- Socket.IO real-time event channel
- Leaflet + OpenStreetMap for the map
- OSRM public routing service for road routes (internet required)
- Browser Web Speech API for voice assistant

## Run locally
1. Install Node.js 20+ and MongoDB Community Server (or use a MongoDB Atlas connection string).
2. Open a terminal in `server`:
   ```bash
   copy .env.example .env
   npm install
   npm run seed
   npm run dev
   ```
3. Open another terminal in `client`:
   ```bash
   copy .env.example .env
   npm install
   npm run dev
   ```
4. Open `http://localhost:5173`.

Set `MONGO_URI` in `server/.env`. The app uses `http://localhost:5000` by default.

## Demo accounts
After running `npm run seed`:
- Admin: `admin@trafficflowx.demo` / `Admin@123`
- Traffic police: `police@trafficflowx.demo` / `Police@123`
- Ambulance operator: `ambulance@trafficflowx.demo` / `Ambulance@123`
- Citizen: `citizen@trafficflowx.demo` / `Citizen@123`

Change these credentials before any deployment.

## Included functionality
- Role-based login, registration, JWT-protected APIs
- Dashboard with live counts and incident summaries
- Interactive OpenStreetMap with incident, hospital, signal, and emergency markers
- Create and update incidents; citizen reports; police/admin moderation
- Dijkstra route planner over a configurable demo road graph, with alternate paths
- OSRM route drawing for origin/destination coordinates when internet is available
- Adaptive traffic signal simulation based on lane density
- Emergency corridor request, ambulance GPS simulation, hospital destination, green-wave signal preemption and alert feed
- Hospital directory and emergency destination selection
- Violation report submission and authorized review
- Analytics, notifications, and Socket.IO updates
- Browser voice assistant (supported browsers only)
- Uber and Rapido deep links using the selected destination

## Important integration notes
This is a functional academic/demo application. Public OpenStreetMap tiles and OSRM routing require internet access and are subject to their public service policies. Traffic density and signal timing are simulated unless a city traffic-feed/API is connected. Emergency signal preemption is simulated in the application; it does not control physical traffic lights, dispatch real ambulances, or contact hospitals/emergency services. Uber/Rapido links open their services; no private ride-hailing API credentials are embedded.

## API overview
- `/api/auth` – register, login, current user
- `/api/dashboard` – summary and analytics
- `/api/incidents` – list, create, update, delete
- `/api/routes/plan` – Dijkstra route plan
- `/api/signals` – signal list and adaptive timing
- `/api/emergencies` – create, list, update corridor status
- `/api/hospitals` – hospital directory
- `/api/violations` – report and review violations
- `/api/notifications` – user notifications

## Code0 activity log (document these during your actual development)
1. Scaffolded React/Vite client and Express API; configured environment variables and MongoDB connection.
2. Implemented JWT authentication, password hashing, and role-based middleware.
3. Added incident and violation workflows with validation and authorization.
4. Implemented Dijkstra route planning and Leaflet map visualization.
5. Added emergency corridor simulation, Socket.IO events, analytics, and browser voice commands.

## Suggested verification
- Register a citizen and submit an incident and violation report.
- Sign in as police and update an incident status.
- Sign in as ambulance operator and create an emergency corridor.
- Use the route planner and test an alternate route.
- Change signal density and run adaptive timing.
- Verify dashboard counts and notification feed update.
