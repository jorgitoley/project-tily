import React, { useState, useEffect } from 'react';
import { User, Link, LinkType } from '../types';
import { getUserLinks, createLink, deleteLink, upgradeUserToPro } from '../services/storage';
import { generateLinkSuggestion, generateWhatsAppMessage } from '../services/geminiService';

interface DashboardProps {
    user: User;
    onRefreshUser: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onRefreshUser }) => {
    const [links, setLinks] = useState<Link[]>([]);
    const [activeTab, setActiveTab] = useState<LinkType>(LinkType.SHORTENER);
    const [isLoading, setIsLoading] = useState(false);
    const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
    
    // Form States
    const [longUrl, setLongUrl] = useState('');
    const [alias, setAlias] = useState('');
    const [waPhone, setWaPhone] = useState('');
    const [waMessage, setWaMessage] = useState('');
    const [aiTone, setAiTone] = useState<'professional' | 'friendly' | 'fun'>('friendly');
    const [isAiGenerating, setIsAiGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const refreshLinks = () => {
        setLinks(getUserLinks(user.id).sort((a, b) => b.createdAt - a.createdAt));
    };

    useEffect(() => {
        refreshLinks();
    }, [user.id]);

    const handleCreateLink = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            await createLink({
                userId: user.id,
                type: activeTab,
                originalUrl: activeTab === LinkType.SHORTENER ? longUrl : `https://wa.me/${waPhone}`,
                alias: alias || undefined,
                whatsappNumber: waPhone,
                whatsappMessage: waMessage,
                description: activeTab === LinkType.SHORTENER ? 'Enlace corto' : `WhatsApp a ${waPhone}`
            });
            
            // Reset form
            setLongUrl('');
            setAlias('');
            setWaPhone('');
            setWaMessage('');
            refreshLinks();
        } catch (err: any) {
            if (err.message && err.message.includes("Límite")) {
                setIsUpgradeModalOpen(true);
            }
            setError(err.message || "Error al crear enlace");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = (id: string) => {
        if(confirm('¿Estás seguro de eliminar este enlace?')) {
            deleteLink(id);
            refreshLinks();
        }
    };

    const handleAiSuggest = async () => {
        if (!longUrl) return;
        setIsAiGenerating(true);
        const suggestion = await generateLinkSuggestion(longUrl);
        if (suggestion.alias) setAlias(suggestion.alias);
        setIsAiGenerating(false);
    };

    const handleAiWaMessage = async () => {
        setIsAiGenerating(true);
        const topic = waMessage || "Consulta de servicios";
        const msg = await generateWhatsAppMessage(topic, aiTone);
        setWaMessage(msg);
        setIsAiGenerating(false);
    };

    const handleSimulatePayment = async () => {
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 1500)); // Fake processing
        await upgradeUserToPro(user.id);
        onRefreshUser(); // Refresh parent state
        setIsUpgradeModalOpen(false);
        setIsLoading(false);
        alert("¡Pago exitoso! Ahora eres Premium.");
    };

    // Derived State
    const linksUsed = links.length;
    const linksLimit = user.isPro ? 'Ilimitado' : 5;
    const progress = user.isPro ? 0 : (linksUsed / 5) * 100;

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Header Stats */}
                <div className="mb-8 flex flex-col md:flex-row justify-between items-end gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                        <p className="text-gray-600 mt-1">Gestiona tus enlaces inteligentes</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 min-w-[250px]">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-500">Uso del Plan {user.isPro ? 'PRO' : 'Gratis'}</span>
                            <span className="text-sm font-bold text-indigo-600">{linksUsed} / {linksLimit}</span>
                        </div>
                        {!user.isPro && (
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${Math.min(progress, 100)}%` }}></div>
                            </div>
                        )}
                        {!user.isPro && (
                             <button 
                                onClick={() => setIsUpgradeModalOpen(true)}
                                className="mt-3 w-full text-xs bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-1.5 rounded hover:opacity-90"
                             >
                                 Actualizar a Premium ($1.50)
                             </button>
                        )}
                    </div>
                </div>

                {/* Creator Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
                    <div className="flex border-b border-gray-200">
                        <button 
                            className={`flex-1 py-4 text-center font-medium ${activeTab === LinkType.SHORTENER ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`}
                            onClick={() => setActiveTab(LinkType.SHORTENER)}
                        >
                            Acortar Enlace
                        </button>
                        <button 
                            className={`flex-1 py-4 text-center font-medium ${activeTab === LinkType.WHATSAPP ? 'bg-green-50 text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:bg-gray-50'}`}
                            onClick={() => setActiveTab(LinkType.WHATSAPP)}
                        >
                            Crear Link WhatsApp
                        </button>
                    </div>

                    <div className="p-6">
                        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">{error}</div>}
                        
                        <form onSubmit={handleCreateLink} className="space-y-4">
                            {activeTab === LinkType.SHORTENER ? (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">URL Larga</label>
                                    <div className="flex gap-2">
                                        <input 
                                            type="url" 
                                            required
                                            placeholder="https://ejemplo.com/mi-pagina-muy-larga"
                                            className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={longUrl}
                                            onChange={(e) => setLongUrl(e.target.value)}
                                        />
                                        <button 
                                            type="button"
                                            onClick={handleAiSuggest}
                                            disabled={!longUrl || isAiGenerating}
                                            className="px-4 py-2 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 font-medium text-sm flex items-center"
                                        >
                                            {isAiGenerating ? '✨ Pensando...' : '✨ Sugerir con IA'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Número WhatsApp</label>
                                        <input 
                                            type="tel" 
                                            required
                                            placeholder="+1 234 567 890"
                                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 outline-none"
                                            value={waPhone}
                                            onChange={(e) => setWaPhone(e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje Inicial</label>
                                        <textarea 
                                            placeholder="Hola, quiero más información..."
                                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 outline-none h-24"
                                            value={waMessage}
                                            onChange={(e) => setWaMessage(e.target.value)}
                                        />
                                        <div className="flex gap-2 mt-2 items-center">
                                            <select 
                                                value={aiTone} 
                                                onChange={(e: any) => setAiTone(e.target.value)}
                                                className="text-sm border-gray-300 rounded p-1 border"
                                            >
                                                <option value="professional">Profesional</option>
                                                <option value="friendly">Amigable</option>
                                                <option value="fun">Divertido</option>
                                            </select>
                                            <button 
                                                type="button"
                                                onClick={handleAiWaMessage}
                                                disabled={isAiGenerating}
                                                className="text-xs text-purple-600 font-semibold hover:underline"
                                            >
                                                {isAiGenerating ? 'Generando...' : 'Generar mensaje con IA'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Alias Personalizado (Opcional)</label>
                                <div className="flex items-center">
                                    <span className="text-gray-500 bg-gray-100 px-3 py-2 border border-r-0 border-gray-300 rounded-l">bity.pw/#/r/</span>
                                    <input 
                                        type="text" 
                                        placeholder="mi-enlace"
                                        className="flex-1 p-2 border border-gray-300 rounded-r focus:ring-2 focus:ring-indigo-500 outline-none"
                                        value={alias}
                                        onChange={(e) => setAlias(e.target.value.replace(/\s+/g, '-').toLowerCase())}
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit"
                                disabled={isLoading}
                                className={`w-full py-3 px-4 rounded-lg text-white font-bold transition ${activeTab === LinkType.SHORTENER ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-green-600 hover:bg-green-700'} disabled:opacity-50`}
                            >
                                {isLoading ? 'Creando...' : 'Crear Enlace'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* List */}
                <h2 className="text-xl font-bold text-gray-800 mb-4">Mis Enlaces</h2>
                <div className="space-y-4">
                    {links.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
                            <p className="text-gray-500">No tienes enlaces creados aún.</p>
                        </div>
                    ) : (
                        links.map(link => (
                            <div key={link.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div className="overflow-hidden">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`text-xs px-2 py-0.5 rounded ${link.type === LinkType.WHATSAPP ? 'bg-green-100 text-green-700' : 'bg-indigo-100 text-indigo-700'}`}>
                                            {link.type === LinkType.WHATSAPP ? 'WhatsApp' : 'Web'}
                                        </span>
                                        <span className="text-xs text-gray-400">{new Date(link.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <a 
                                            href={`#/r/${link.alias}`} 
                                            target="_blank"
                                            className="text-lg font-bold text-indigo-600 hover:underline"
                                        >
                                            bity.pw/#/r/{link.alias}
                                        </a>
                                        <button 
                                            onClick={() => navigator.clipboard.writeText(`${window.location.origin}/#/r/${link.alias}`)}
                                            className="text-gray-400 hover:text-gray-600"
                                            title="Copiar"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 012 2v8a2 2 0 01-2 2h-8a2 2 0 01-2-2v-8a2 2 0 012-2z" /></svg>
                                        </button>
                                    </div>
                                    <p className="text-sm text-gray-500 truncate max-w-md">
                                        {link.type === LinkType.WHATSAPP ? `+${link.whatsappNumber} : ${link.whatsappMessage}` : link.originalUrl}
                                    </p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="text-center">
                                        <div className="text-xl font-bold text-gray-800">{link.clicks}</div>
                                        <div className="text-xs text-gray-500">Clics</div>
                                    </div>
                                    <button 
                                        onClick={() => handleDelete(link.id)}
                                        className="text-red-400 hover:text-red-600 p-2"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Upgrade Modal */}
            {isUpgradeModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                    <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl relative">
                        <button 
                            onClick={() => setIsUpgradeModalOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            ✕
                        </button>
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-500 text-3xl">★</div>
                            <h2 className="text-2xl font-bold text-gray-900">Actualizar a Pro</h2>
                            <p className="text-gray-500 mt-2">Elimina los límites y desbloquea todo el potencial.</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg mb-6">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-gray-700">Suscripción Mensual</span>
                                <span className="font-bold text-indigo-600">$1.50 USD</span>
                            </div>
                            <p className="text-xs text-gray-500">Enlaces ilimitados y soporte prioritario.</p>
                        </div>
                        
                        {/* Fake PayPal Button */}
                        <button 
                            onClick={handleSimulatePayment}
                            disabled={isLoading}
                            className="w-full bg-[#0070ba] hover:bg-[#005ea6] text-white font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 transition"
                        >
                            {isLoading ? 'Procesando...' : (
                                <>
                                    <span className="italic font-serif font-bold text-lg">Pay</span><span className="italic font-serif font-bold text-lg text-blue-200">Pal</span>
                                    <span className="ml-2">Pagar Ahora</span>
                                </>
                            )}
                        </button>
                        <p className="text-center text-xs text-gray-400 mt-4">Pago seguro simulado para demostración.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
