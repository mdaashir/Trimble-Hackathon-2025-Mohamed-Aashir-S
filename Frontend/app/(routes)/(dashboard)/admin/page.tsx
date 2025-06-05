'use client';

import DashboardLayout from '@/app/components/layouts/DashboardLayout';
import Map from '@/app/components/Map/Map';
import {useState} from 'react';

const mockUser = {
    name: 'John Doe',
    email: 'john@example.com',
    role: 'ADMIN' as const,
};

export default function AdminDashboard() {
    const [shelters] = useState([
        {
            id: '1',
            name: 'Central Community Center',
            location: {lat: 13.0827, lng: 80.2707},
            capacity: 500,
            currentOccupancy: 250,
            status: 'AVAILABLE' as const,
        },
    ]);

    const [incidents] = useState([
        {
            id: '1',
            title: 'Road Flooding',
            description: 'Major flooding on Anna Salai',
            location: {lat: 13.0569, lng: 80.2425},
            severity: 'HIGH' as const,
            status: 'OPEN' as const,
            reportedBy: 'Field Officer 1',
            reportedAt: new Date().toISOString(),
        },
    ]);

    return (
        <DashboardLayout role={mockUser.role} user={mockUser}>
            <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Stats */}
                    <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                        <dt className="truncate text-sm font-medium text-gray-500">
                            Active Incidents
                        </dt>
                        <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                            12
                        </dd>
                    </div>
                    <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                        <dt className="truncate text-sm font-medium text-gray-500">
                            Available Shelters
                        </dt>
                        <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                            8/10
                        </dd>
                    </div>
                    <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                        <dt className="truncate text-sm font-medium text-gray-500">
                            Field Officers
                        </dt>
                        <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                            24
                        </dd>
                    </div>
                    <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                        <dt className="truncate text-sm font-medium text-red-500">
                            High Risk Areas
                        </dt>
                        <dd className="mt-1 text-3xl font-semibold tracking-tight text-red-600">
                            3
                        </dd>
                    </div>
                </div>

                {/* Map */}
                <div className="overflow-hidden rounded-lg bg-white shadow">
                    <div className="p-6">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">
                            Emergency Overview
                        </h3>
                        <div className="mt-2 h-96">
                            <Map shelters={shelters} incidents={incidents}/>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="overflow-hidden rounded-lg bg-white shadow">
                    <div className="p-6">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">
                            Recent Activity
                        </h3>
                        <div className="mt-2">
                            <ul role="list" className="space-y-4">
                                {incidents.map((incident) => (
                                    <li
                                        key={incident.id}
                                        className="flex items-center justify-between space-x-4 rounded-lg bg-gray-50 p-4"
                                    >
                                        <div>
                                            <p className="font-medium text-gray-900">{incident.title}</p>
                                            <p className="text-sm text-gray-500">
                                                {incident.description}
                                            </p>
                                        </div>
                                        <span
                                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                incident.severity === 'HIGH'
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-yellow-100 text-yellow-800'
                                            }`}
                                        >
                      {incident.severity}
                    </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
} 
