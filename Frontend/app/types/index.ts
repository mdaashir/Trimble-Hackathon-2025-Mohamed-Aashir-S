export type UserRole = 'ADMIN' | 'FIELD_OFFICER' | 'COORDINATOR';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
}

export interface GeoLocation {
    lat: number;
    lng: number;
}

export interface EmergencyShelter {
    id: string;
    name: string;
    location: GeoLocation;
    capacity: number;
    currentOccupancy: number;
    status: 'AVAILABLE' | 'FULL' | 'UNAVAILABLE';
}

export interface IncidentReport {
    id: string;
    title: string;
    description: string;
    location: GeoLocation;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
    reportedBy: string;
    reportedAt: string;
    images?: string[];
}

export interface RiskZone {
    id: string;
    name: string;
    level: 'LOW' | 'MEDIUM' | 'HIGH';
    polygon: GeoLocation[];
    population: number;
    lastUpdated: string;
}
