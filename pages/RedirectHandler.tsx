import React, { useEffect, useState } from 'react';
import { getLinkByAlias, incrementClick } from '../services/storage';

interface RedirectHandlerProps {
    alias: string;
}

const RedirectHandler: React.FC<RedirectHandlerProps> = ({ alias }) => {
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const link = getLinkByAlias(alias);
        
        if (link) {
            incrementClick(link.id);
            if (link.type === 'WHATSAPP') {
                const phone = link.whatsappNumber?.replace(/\D/g, '');
                const text = encodeURIComponent(link.whatsappMessage || '');
                window.location.href = `https://wa.me/${phone}?text=${text}`;
            } else {
                // Ensure protocol exists
                let url = link.originalUrl;
                if (!url.startsWith('http')) {
                    url = 'https://' + url;
                }
                window.location.href = url;
            }
        } else {
            setError("Enlace no encontrado o expirado.");
        }
    }, [alias]);

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
                <div className="text-center">
                    <h1 className="text-6xl font-bold text-gray-300">404</h1>
                    <p className="text-xl text-gray-600 mt-4">{error}</p>
                    <a href="/" className="mt-8 inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
                        Ir al Inicio
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="animate-pulse flex flex-col items-center">
                <div className="h-12 w-12 bg-indigo-600 rounded-full mb-4"></div>
                <p className="text-gray-500">Redirigiendo...</p>
            </div>
        </div>
    );
};

export default RedirectHandler;
