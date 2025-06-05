'use client';

import DashboardLayout from '@/app/components/layouts/DashboardLayout';
import Map from '@/app/components/Map/Map';
import {EmergencyShelter, IncidentReport} from '@/app/types';
import {useState} from 'react';

const mockUser = {
    name: 'Raj Kumar',
    email: 'raj@example.com',
    role: 'FIELD_OFFICER' as const,
};

export default function FieldOfficerDashboard() {
    const [incidents] = useState<IncidentReport[]>([
        {
            id: '1',
            title: 'Road Flooding',
            description: 'Major flooding on Anna Salai',
            location: {lat: 13.0569, lng: 80.2425},
            severity: 'HIGH',
            status: 'OPEN',
            reportedBy: 'Field Officer 1',
            reportedAt: new Date().toISOString(),
        },
    ]);

    const [shelters] = useState<EmergencyShelter[]>([
        {
            id: '1',
            name: 'Central Community Center',
            location: {lat: 13.0827, lng: 80.2707},
            capacity: 500,
            currentOccupancy: 250,
            status: 'AVAILABLE',
        },
        {
            id: '2',
            name: 'East Zone School',
            location: {lat: 13.0877, lng: 80.2757},
            capacity: 300,
            currentOccupancy: 300,
            status: 'FULL',
        },
    ]);

    return (
        <DashboardLayout role={mockUser.role} user={mockUser}>
            <div className="space-y-6">
                {/* Quick Actions */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <button
                        className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-white hover:bg-red-700">
                        <span className="text-sm font-semibold">Report New Incident</span>
                    </button>
                    <button
                        className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700">
                        <span className="text-sm font-semibold">Update Shelter Status</span>
                    </button>
                </div>

                {/* Area Map */}
                <div className="overflow-hidden rounded-lg bg-white shadow">
                    <div className="p-6">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">
                            Area Overview
                        </h3>
                        <div className="mt-2 h-96">
                            <Map incidents={incidents} shelters={shelters}/>
                        </div>
                    </div>
                </div>

                {/* Nearby Shelters */}
                <div className="overflow-hidden rounded-lg bg-white shadow">
                    <div className="p-6">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">
                            Nearby Shelters
                        </h3>
                        <div className="mt-4">
                            <div className="flow-root">
                                <ul role="list" className="-my-5 divide-y divide-gray-200">
                                    {shelters.map((shelter) => (
                                        <li key={shelter.id} className="py-5">
                                            <div className="relative focus-within:ring-2 focus-within:ring-indigo-500">
                                                <h3 className="text-sm font-semibold text-gray-800">
                                                    {shelter.name}
                                                </h3>
                                                <div className="mt-2 flex items-center gap-x-4">
                          <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  shelter.status === 'AVAILABLE'
                                      ? 'bg-green-100 text-green-800'
                                      : shelter.status === 'FULL'
                                          ? 'bg-red-100 text-red-800'
                                          : 'bg-yellow-100 text-yellow-800'
                              }`}
                          >
                            {shelter.status}
                          </span>
                                                    <span className="text-xs text-gray-500">
                            Capacity: {shelter.currentOccupancy}/{shelter.capacity}
                          </span>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* My Recent Reports */}
                <div className="overflow-hidden rounded-lg bg-white shadow">
                    <div className="p-6">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">
                            My Recent Reports
                        </h3>
                        <div className="mt-4">
                            <div className="flow-root">
                                <ul role="list" className="-my-5 divide-y divide-gray-200">
                                    {incidents.map((incident) => (
                                        <li key={incident.id} className="py-5">
                                            <div className="relative focus-within:ring-2 focus-within:ring-indigo-500">
                                                <h3 className="text-sm font-semibold text-gray-800">
                                                    {incident.title}
                                                </h3>
                                                <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                                                    {incident.description}
                                                </p>
                                                <div className="mt-2 flex items-center gap-x-4">
                          <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  incident.severity === 'HIGH'
                                      ? 'bg-red-100 text-red-800'
                                      : incident.severity === 'MEDIUM'
                                          ? 'bg-yellow-100 text-yellow-800'
                                          : 'bg-green-100 text-green-800'
                              }`}
                          >
                            {incident.severity}
                          </span>
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                            incident.status === 'OPEN'
                                                                ? 'bg-blue-100 text-blue-800'
                                                                : incident.status === 'IN_PROGRESS'
                                                                    ? 'bg-yellow-100 text-yellow-800'
                                                                    : 'bg-green-100 text-green-800'
                                                        }`}
                                                    >
                            {incident.status}
                          </span>
                                                    <span className="text-xs text-gray-500">
                            {new Date(incident.reportedAt).toLocaleDateString()}
                          </span>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
} 
