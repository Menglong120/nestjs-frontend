"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/UI';

interface User {
    _id: string;
    email: string;
    name?: string;
}

export default function DashboardPage() {
    const { user, logout, isLoading } = useAuth();
    const [users, setUsers] = useState<User[]>([]);
    const [fetchError, setFetchError] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/users`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) throw new Error('Failed to fetch users');

                const data = await response.json();
                setUsers(data);
            } catch (err: any) {
                setFetchError(err.message);
            }
        };

        if (user) {
            fetchUsers();
        }
    }, [user]);

    if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    if (!user) return null; // AuthContext handles redirect

    return (
        <div className="min-h-screen bg-background p-8 animate-fade-in">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-4xl font-bold text-gradient">Dashboard</h1>
                        <p className="text-slate-500 mt-2">Welcome back, {user.email}</p>
                    </div>
                    <Button variant="outline" onClick={logout}>Sign Out</Button>
                </div>

                <div className="bg-card rounded-2xl shadow-xl border border-border p-8">
                    <h2 className="text-xl font-semibold mb-6 flex items-center">
                        <span className="w-2 h-6 bg-primary rounded-full mr-3"></span>
                        Registered Users
                    </h2>

                    {fetchError ? (
                        <p className="text-red-500">{fetchError}</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-border text-slate-400 text-sm uppercase tracking-wider">
                                        <th className="pb-4 font-medium">Name</th>
                                        <th className="pb-4 font-medium">Email</th>
                                        <th className="pb-4 font-medium line-clamp-1">Account ID</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {users.map((u) => (
                                        <tr key={u._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="py-4 font-medium">{u.name || 'Anonymous'}</td>
                                            <td className="py-4 text-slate-500">{u.email}</td>
                                            <td className="py-4 text-xs font-mono text-slate-400">{u._id}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
