'use client';

import DashboardLayout from '@/app/components/layouts/DashboardLayout';
import Map from '@/app/components/Map/Map';
import {IncidentReport} from '@/app/types';
import {useState} from 'react';

const mockUser = {
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    role: 'COORDINATOR' as const,
};

export default function CoordinatorDashboard() {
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
        {
            id: '2',
            title: 'Power Outage',
            description: 'Multiple blocks affected in T. Nagar',
            location: {lat: 13.0418, lng: 80.2341},
            severity: 'MEDIUM',
            status: 'IN_PROGRESS',
            reportedBy: 'Field Officer 2',
            reportedAt: new Date().toISOString(),
        },
    ]);

    return (
        <DashboardLayout role={mockUser.role} user={mockUser}>
            <div className="space-y-6">
                {/* Quick Actions */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <button
                        className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700">
                        <span className="text-sm font-semibold">Create Alert</span>
                    </button>
                    <button
                        className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-white hover:bg-green-700">
                        <span className="text-sm font-semibold">Assign Task</span>
                    </button>
                    <button
                        className="flex items-center justify-center gap-2 rounded-lg bg-yellow-600 px-4 py-3 text-white hover:bg-yellow-700">
                        <span className="text-sm font-semibold">Update Status</span>
                    </button>
                    <button
                        className="flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-3 text-white hover:bg-purple-700">
                        <span className="text-sm font-semibold">Generate Report</span>
                    </button>
                </div>

                {/* Active Incidents Map */}
                <div className="overflow-hidden rounded-lg bg-white shadow">
                    <div className="p-6">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">
                            Active Incidents
                        </h3>
                        <div className="mt-2 h-96">
                            <Map incidents={incidents}/>
                        </div>
                    </div>
                </div>

                {/* Incident List */}
                <div className="overflow-hidden rounded-lg bg-white shadow">
                    <div className="p-6">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">
                            Recent Incidents
                        </h3>
                        <div className="mt-4">
                            <div className="flow-root">
                                <ul role="list" className="-my-5 divide-y divide-gray-200">
                                    {incidents.map((incident) => (
                                        <li key={incident.id} className="py-5">
                                            <div className="relative focus-within:ring-2 focus-within:ring-indigo-500">
                                                <h3 className="text-sm font-semibold text-gray-800">
                                                    <a href="#" className="hover:underline focus:outline-none">
                                                        <span className="absolute inset-0" aria-hidden="true"/>
                                                        {incident.title}
                                                    </a>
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
                            Reported by {incident.reportedBy}
                          </span>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-6">
                                <a
                                    href="#"
                                    className="flex w-full items-center justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                                >
                                    View all
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
} 
