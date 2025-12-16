import React, { useEffect, useState } from 'react';
import { User, Link } from '../types';
import { getUsers, getLinks } from '../services/storage';

const Admin: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [links, setLinks] = useState<Link[]>([]);

    useEffect(() => {
        setUsers(getUsers());
        setLinks(getLinks());
    }, []);

    const totalClicks = links.reduce((acc, link) => acc + link.clicks, 0);

    return (
        <div className="min-h-screen bg-slate-100 p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-800 mb-8">Panel de Administración</h1>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
                        <p className="text-gray-500 text-sm font-medium">Usuarios Totales</p>
                        <p className="text-2xl font-bold text-slate-800">{users.length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
                        <p className="text-gray-500 text-sm font-medium">Enlaces Totales</p>
                        <p className="text-2xl font-bold text-slate-800">{links.length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
                        <p className="text-gray-500 text-sm font-medium">Clics Totales</p>
                        <p className="text-2xl font-bold text-slate-800">{totalClicks}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
                        <p className="text-gray-500 text-sm font-medium">Usuarios PRO</p>
                        <p className="text-2xl font-bold text-slate-800">{users.filter(u => u.isPro).length}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Users Table */}
                    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                            <h3 className="font-bold text-gray-700">Usuarios Recientes</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left font-medium text-gray-500">Nombre</th>
                                        <th className="px-6 py-3 text-left font-medium text-gray-500">Email</th>
                                        <th className="px-6 py-3 text-center font-medium text-gray-500">Plan</th>
                                        <th className="px-6 py-3 text-right font-medium text-gray-500">Registro</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {users.slice(0, 10).map(user => (
                                        <tr key={user.id}>
                                            <td className="px-6 py-3">{user.name}</td>
                                            <td className="px-6 py-3">{user.email}</td>
                                            <td className="px-6 py-3 text-center">
                                                {user.isPro ? 
                                                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold">PRO</span> 
                                                    : <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">Free</span>
                                                }
                                            </td>
                                            <td className="px-6 py-3 text-right text-gray-500">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Links Table */}
                    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                            <h3 className="font-bold text-gray-700">Últimos Enlaces</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left font-medium text-gray-500">Alias</th>
                                        <th className="px-6 py-3 text-left font-medium text-gray-500">Destino</th>
                                        <th className="px-6 py-3 text-center font-medium text-gray-500">Clics</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {links.sort((a,b) => b.createdAt - a.createdAt).slice(0, 10).map(link => (
                                        <tr key={link.id}>
                                            <td className="px-6 py-3 font-medium text-indigo-600">{link.alias}</td>
                                            <td className="px-6 py-3 text-gray-500 truncate max-w-[150px]" title={link.originalUrl}>
                                                {link.type === 'WHATSAPP' ? 'WhatsApp Gen' : link.originalUrl}
                                            </td>
                                            <td className="px-6 py-3 text-center">{link.clicks}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
