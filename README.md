# TrafficFlowX – Smart Traffic & Emergency Management System

TrafficFlowX is a full-stack MERN application designed to demonstrate smart traffic management and emergency coordination. It provides traffic monitoring, incident reporting, route planning, adaptive traffic signal simulation, and emergency green-corridor coordination through a web-based interface.

## 1. Project Overview

TrafficFlowX aims to provide a centralized platform for managing traffic-related incidents and coordinating emergency transportation.

The application supports different user roles, including administrators, traffic police officers, ambulance operators, and citizens.

## 2. Technology Stack

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript
- Leaflet
- OpenStreetMap

### Backend
- Node.js
- Express.js
- REST APIs
- Socket.IO

### Database
- MongoDB
- Mongoose

### Authentication and Security
- JWT authentication
- bcrypt password hashing
- Role-based authorization
- Request validation

### Additional Technologies
- Dijkstra's shortest-path algorithm
- Browser Web Speech API
- Uber and Rapido deep links

## 3. Key Features

### Authentication and User Management
- User registration and login.
- JWT-based authentication.
- Role-based access for different users.
- Password hashing using bcrypt.

### Traffic Dashboard
- Traffic and incident summaries.
- Dashboard statistics.
- Incident monitoring.
- Notifications.

### Interactive Traffic Map
- OpenStreetMap integration.
- Interactive map using Leaflet.
- Incident, hospital, signal and emergency markers.

### Incident Management
- Citizens can report traffic incidents.
- Authorized users can review and update incident status.
- Incident information is stored in MongoDB.

### Route Planning
- Dijkstra-based route planning using a configurable demo road graph.
- Alternative route suggestions.
- Route visualization.

### Adaptive Traffic Signal Simulation
- Traffic signal monitoring.
- Lane-density-based adaptive timing simulation.
- Signal status visualization.

### Emergency Green Corridor
- Emergency corridor request management.
- Ambulance GPS simulation.
- Hospital destination selection.
- Green-wave signal preemption simulation.
- Emergency alerts and notifications.

### Hospital Directory
- Hospital listing.
- Emergency destination selection.
- Hospital markers on the map.

### Traffic Violation Management
- Violation report submission.
- Authorized review of submitted reports.

### Analytics and Notifications
- Traffic and incident analytics.
- Notification feed.
- Socket.IO event communication.

### Voice Assistant
- Browser-based voice interaction using the Web Speech API.
- Availability depends on browser support and permissions.

### Ride-Hailing Integration
- Uber and Rapido deep links using the selected destination.

## 4. System Architecture

The application follows a three-tier MERN architecture.

```text
             USER
               |
               v
       REACT FRONTEND
          (Vite)
               |
               v
        AXIOS API CLIENT
               |
               v
       EXPRESS.JS SERVER
               |
       +-------+--------+
       |       |        |
       v       v        v
   AUTH APIs  TRAFFIC   EMERGENCY
              APIs      APIs
       |       |        |
       +-------+--------+
               |
               v
        MONGODB DATABASE
          (Mongoose)
               |
               v
        STORED APPLICATION
              DATA

       SOCKET.IO EVENTS
               |
               v
       FRONTEND NOTIFICATIONS
```

## 5. Project Folder Structure

```text
TrafficFlowX/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── seed.js
│
└── README.md
```

## 6. Prerequisites

Install the following before running the application:

- Node.js 20 or later
- npm
- MongoDB Community Server or MongoDB Atlas
- Git
- Visual Studio Code (recommended)

## 7. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/rmanasagowricse2405q6-svg/TrafficFlowX.git
cd TrafficFlowX
```

### Step 2: Configure the Backend

Open a terminal inside the `server` directory.

```bash
cd server
```

Create the environment file:

```powershell
Copy-Item .env.example .env
```

Install dependencies:

```bash
npm install
```

Configure the MongoDB connection string in `server/.env`.

Example:

```env
MONGO_URI=mongodb://127.0.0.1:27017/trafficflowx
PORT=5000
```

Use the other environment variables from `.env.example` as required by the application.

### Step 3: Seed the Database

Run:

```bash
npm run seed
```

This creates the demo accounts and initial application data.

### Step 4: Start the Backend

```bash
npm run dev
```

The backend API runs at:

```text
http://localhost:5000
```

### Step 5: Configure the Frontend

Open another terminal and navigate to the `client` directory from the project root.

```bash
cd client
```

Create the environment file:

```powershell
Copy-Item .env.example .env
```

Install dependencies:

```bash
npm install
```

### Step 6: Start the Frontend

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## 8. Demo Login Credentials

Run the database seed command before using these accounts.

| Role | Email | Password |
|---|---|---|
| Admin | admin@trafficflowx.demo | Admin@123 |
| Traffic Police | police@trafficflowx.demo | Police@123 |
| Ambulance Operator | ambulance@trafficflowx.demo | Ambulance@123 |
| Citizen | citizen@trafficflowx.demo | Citizen@123 |

**Security note:** These are demonstration credentials. Change them and configure secure environment variables before any deployment.

## 9. API Overview

The backend provides REST API endpoints for the application's major workflows.

| API Endpoint | Purpose |
|---|---|
| `/api/auth` | Registration, login and current user |
| `/api/dashboard` | Dashboard summary and analytics |
| `/api/incidents` | Incident management |
| `/api/routes/plan` | Dijkstra route planning |
| `/api/signals` | Traffic signal management |
| `/api/emergencies` | Emergency corridor management |
| `/api/hospitals` | Hospital directory |
| `/api/violations` | Traffic violation reports |
| `/api/notifications` | User notifications |

## 10. Testing and Verification

The following workflows can be used to verify the application:

1. Register a citizen account and log in.
2. Submit a traffic incident report.
3. Submit a traffic violation report.
4. Log in as traffic police and review an incident.
5. Log in as an ambulance operator and create an emergency corridor.
6. Use the route planner and test alternative routes.
7. Change traffic density and run adaptive signal timing.
8. Check dashboard statistics and notifications.

The application was run locally, the MongoDB connection was verified, and the frontend, backend and route-planning workflow were tested.

## 11. Important Integration Notes and Limitations

TrafficFlowX is a functional academic and demonstration application.

- Traffic density and signal timing are simulated unless connected to an external traffic data source.
- Emergency corridor coordination and green-wave signal preemption are simulations. They do not control physical traffic lights.
- Ambulance GPS movement is simulated and does not represent verified live GPS tracking.
- The route planner uses a configurable demo road graph for Dijkstra-based route calculation.
- OpenStreetMap map tiles require internet access and are subject to their usage policies.
- Real emergency dispatch, hospital communication and traffic department integration are not implemented.
- Voice assistant functionality depends on browser support and microphone permissions.
- Uber and Rapido links open their respective services; no private ride-hailing API credentials are included.

## 12. AI-Assisted Development Using Code0

Code0, the Frigga VS Code extension, was used as an AI-assisted development and code-review tool during the development of TrafficFlowX.

### Development Activities

**1. Project Architecture Analysis**
- Analyzed the MERN project structure.
- Reviewed React components, Express APIs and MongoDB models.
- Examined the application's main workflows and architecture.
- Identified implemented features and technical limitations.

**2. Authentication and Security Review**
- Reviewed user registration and login workflows.
- Examined bcrypt password hashing and JWT authentication.
- Inspected authentication middleware and role-based authorization.
- Identified potential security improvements.

**3. API Validation and Error Handling Review**
- Examined Express API routes and request validation.
- Reviewed HTTP status codes and error responses.
- Identified areas where input validation and database error handling could be improved.

**4. MongoDB Database Review**
- Examined Mongoose schemas, fields and references.
- Reviewed database operations and data consistency.
- Identified potential duplicate-record and validation issues.

**5. Frontend and Backend Integration Review**
- Reviewed React components and Axios API integration.
- Examined authentication token handling.
- Reviewed Socket.IO events and real-time notifications.
- Identified incomplete integrations and simulated features.

### How Code0 Helped

Code0 helped accelerate code understanding, architecture exploration, security reviews and identification of potential integration issues.

It provided useful insights into the existing codebase and highlighted areas that could be improved.

### Independent Verification

I independently ran the application locally, verified the MongoDB connection, checked frontend and backend startup, and tested the route-planning workflow.

I reviewed the AI-generated findings instead of treating every suggestion as a confirmed defect.

### Outcome

The Code0-assisted reviews provided a clearer understanding of the application's architecture, implemented functionality, security considerations and areas requiring future improvement.

## 13. Future Improvements

- Integration with real-time traffic data APIs.
- Live GPS tracking for emergency vehicles.
- Integration with actual traffic signal infrastructure.
- Advanced traffic prediction using machine learning.
- Stronger API validation and security controls.
- Automated backend and frontend testing.
- Cloud deployment and monitoring.
- Improved real-time notifications and dashboard updates.

## 14. Author

**Project:** TrafficFlowX – Smart Traffic & Emergency Management System

**Technology:** MongoDB, Express.js, React.js and Node.js.

**GitHub Repository:**  
https://github.com/rmanasagowricse2405q6-svg/TrafficFlowX