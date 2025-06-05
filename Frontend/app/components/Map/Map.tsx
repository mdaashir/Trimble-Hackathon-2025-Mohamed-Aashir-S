'use client';

import type {EmergencyShelter, IncidentReport, RiskZone} from '@/app/types';
import {MapContainer, Marker, Popup, TileLayer} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

interface MapProps {
    center?: [number, number];
    zoom?: number;
    shelters?: EmergencyShelter[];
    incidents?: IncidentReport[];
    riskZones?: RiskZone[];
}

const DEFAULT_CENTER: [number, number] = [13.0827, 80.2707]; // Chennai coordinates
const DEFAULT_ZOOM = 12;

export default function Map({
                                center = DEFAULT_CENTER,
                                zoom = DEFAULT_ZOOM,
                                shelters = [],
                                incidents = [],
                            }: MapProps) {
    return (
        <MapContainer
            center={center}
            zoom={zoom}
            scrollWheelZoom={true}
            className="w-full h-full rounded-lg shadow-lg"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Render shelters */}
            {shelters.map((shelter) => (
                <Marker
                    key={shelter.id}
                    position={[shelter.location.lat, shelter.location.lng]}
                >
                    <Popup>
                        <div className="p-2">
                            <h3 className="font-semibold">{shelter.name}</h3>
                            <p>Capacity: {shelter.currentOccupancy}/{shelter.capacity}</p>
                            <p>Status: {shelter.status}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}

            {/* Render incidents */}
            {incidents.map((incident) => (
                <Marker
                    key={incident.id}
                    position={[incident.location.lat, incident.location.lng]}
                >
                    <Popup>
                        <div className="p-2">
                            <h3 className="font-semibold">{incident.title}</h3>
                            <p>{incident.description}</p>
                            <p>Severity: {incident.severity}</p>
                            <p>Status: {incident.status}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}

            {/* TODO: Add RiskZone polygons */}
        </MapContainer>
    );
} 
