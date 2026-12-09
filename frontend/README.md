# Livora – Urban Living Assistant

Livora is a modern urban living platform designed to simplify everyday living. It brings essential housing and household services together in one place through a clean, responsive and interactive web interface.

## Features

- **Property Listings:** Explore available flats, rooms and PG accommodations.
- **Appliance Rentals:** Browse household appliances available for rental.
- **Local Services:** Discover home-related services and service providers.
- **Bill Splitting:** Manage and share expenses.
- **User Dashboard:** Access account information and activity.
- **Provider Portal:** Manage listings, services and availability.
- **Authentication UI:** Login and registration interfaces with demo account support.
- **Responsive Design:** User-friendly interface across different screen sizes.

## Tech Stack

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Lucide React
- Axios

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/adityashrmaa/Livora.git
```

Navigate to the frontend directory:

```bash
cd Livora/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## Demo Information

Livora currently runs as a frontend demonstration.

- Demo accounts and application data are stored in the browser.
- Data persistence uses browser local storage.
- Provider demo login:

```text
Email: homes@livora.demo
Password: Homes@123
```

The frontend currently uses demo data and is not connected to a production backend.

## Future Scope

- Spring Boot backend integration
- MySQL database connectivity
- JWT-based authentication
- Role-based authorization
- Real-time property and service management
- Online booking and payment integration

## Project Status

**Frontend: Completed**

Backend development and full-stack integration are planned for a future phase.

---

Developed as a university mini project.

**Livora – Making Urban Living Simpler.**
