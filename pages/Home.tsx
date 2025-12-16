import React from 'react';

interface HomeProps {
    onNavigate: (path: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
    return (
        <div className="flex flex-col min-h-[calc(100vh-64px)]">
            {/* Hero Section */}
            <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Acorta, Comparte y Conecta
                    </h1>
                    <p className="text-lg md:text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
                        Crea enlaces cortos personalizados y links de WhatsApp profesionales potenciados con Inteligencia Artificial.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button 
                            onClick={() => onNavigate('/register')}
                            className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transition transform hover:-translate-y-1"
                        >
                            Comenzar Gratis
                        </button>
                        <button 
                            onClick={() => onNavigate('/login')}
                            className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-indigo-600 transition"
                        >
                            Ya tengo cuenta
                        </button>
                    </div>
                </div>
            </header>

            {/* Features Grid */}
            <section className="py-16 bg-white px-4">
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                    <div className="p-6 rounded-xl bg-slate-50 border border-slate-100 text-center hover:shadow-md transition">
                        <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Acortador URL</h3>
                        <p className="text-gray-600">Transforma enlaces largos en links cortos y memorables. Personaliza tu alias para mayor impacto.</p>
                    </div>
                    <div className="p-6 rounded-xl bg-slate-50 border border-slate-100 text-center hover:shadow-md transition">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Generador WhatsApp</h3>
                        <p className="text-gray-600">Crea enlaces directos a tu chat con mensajes predefinidos. Ideal para ventas y soporte.</p>
                    </div>
                    <div className="p-6 rounded-xl bg-slate-50 border border-slate-100 text-center hover:shadow-md transition">
                        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Potenciado con IA</h3>
                        <p className="text-gray-600">Usa Gemini para sugerir nombres creativos y redactar mensajes perfectos para tus clientes.</p>
                    </div>
                </div>
            </section>

             {/* Pricing Mini Section */}
             <section className="py-16 bg-gray-50 border-t border-gray-200 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Simple y Accesible</h2>
                    <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                            <h3 className="text-xl font-semibold text-gray-500">Gratis</h3>
                            <div className="text-4xl font-bold mt-4 mb-6">$0</div>
                            <ul className="text-left space-y-3 mb-8 text-gray-600">
                                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 5 Enlaces creados</li>
                                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Estadísticas básicas</li>
                                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Acceso a IA</li>
                            </ul>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-indigo-600 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs px-3 py-1 rounded-bl-lg">RECOMENDADO</div>
                            <h3 className="text-xl font-semibold text-indigo-600">Pro</h3>
                            <div className="text-4xl font-bold mt-4 mb-6">$1.50 <span className="text-sm font-normal text-gray-500">/mes</span></div>
                            <ul className="text-left space-y-3 mb-8 text-gray-600">
                                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Enlaces Ilimitados</li>
                                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Estadísticas avanzadas</li>
                                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Soporte prioritario</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
