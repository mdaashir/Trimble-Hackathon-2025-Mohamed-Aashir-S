# Flood Risk Management System

A comprehensive web application for district government emergency management, focusing on flood risk assessment and response planning.

## Features

### Role-Based Access

- **Admin Dashboard**: Complete overview of emergency situations, resource allocation, and team management
- **Coordinator Dashboard**: Incident management, task assignment, and response coordination
- **Field Officer View**: Mobile-first interface for incident reporting and shelter status updates

### Key Components

1. **Interactive Map Interface**
   - Real-time visualization of incidents and shelters
   - Color-coded risk zones
   - Clickable markers with detailed information

2. **Emergency Response Management**
   - Incident reporting and tracking
   - Shelter capacity monitoring
   - Team coordination and task assignment

3. **Data Visualization**
   - Real-time statistics and analytics
   - Resource allocation overview
   - Risk assessment visualization

## Tech Stack

- **Frontend Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Leaflet.js
- **Charts**: Recharts
- **UI Components**: Headless UI
- **State Management**: Zustand
- **Authentication**: NextAuth.js

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mdaashir/Trimble-Hackathon-2025-Mohamed-Aashir-S.git FRMS
   cd FRMS/Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
app/
├── components/           # Reusable UI components
│   ├── Map/             # Map-related components
│   └── layouts/         # Layout components
├── features/            # Feature-specific components
├── lib/                 # Utility functions and helpers
├── (routes)/           # Next.js app router pages
│   ├── (auth)/         # Authentication routes
│   └── (dashboard)/    # Role-specific dashboards
└── types/              # TypeScript type definitions
```

## Development

### Code Style

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting

### Best Practices

1. **Component Organization**
   - Keep components small and focused
   - Use TypeScript interfaces for props
   - Implement proper error handling

2. **State Management**
   - Use React hooks for local state
   - Implement Zustand for global state
   - Keep state updates atomic

3. **Performance**
   - Implement proper code splitting
   - Optimize images and assets
   - Use proper caching strategies

## License

This project is licensed under the MIT License - see the LICENSE file for details.
