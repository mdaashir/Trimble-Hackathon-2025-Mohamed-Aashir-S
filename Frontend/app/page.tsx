'use client';

import {UserRole} from '@/app/types';
import {useRouter} from 'next/navigation';
import {useEffect} from 'react';

// Mock authentication - replace with actual auth logic
const mockUser = {
    role: 'ADMIN' as UserRole,
};

export default function Home() {
    const router = useRouter();

    useEffect(() => {
        // Redirect based on user role
        switch (mockUser.role) {
            case 'ADMIN':
                router.push('/admin');
                break;
            case 'COORDINATOR':
                router.push('/coordinator');
                break;
            case 'FIELD_OFFICER':
                router.push('/field');
                break;
            default:
                router.push('/auth/signin');
        }
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
                <h2 className="text-2xl font-semibold text-gray-900">
                    Flood Risk Management System
                </h2>
                <p className="mt-2 text-gray-600">Redirecting to your dashboard...</p>
            </div>
        </div>
    );
}
