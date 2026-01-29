import React, { useState, useEffect } from 'react';
import { LayoutDashboard, ShieldAlert, FileText, Settings, LogOut, Search, Bell, Menu, X, Globe, User as UserIcon, Database } from 'lucide-react';
import RiskForm from './components/RiskForm';
import FraudDashboard from './components/FraudDashboard';
import ActuarialReports from './components/ActuarialReports';
import LoginPage from './components/LoginPage';
import RegistryManagement from './components/RegistryManagement';

const App = () => {
    const [currentUser, setCurrentUser] = useState(() => {
        const saved = localStorage.getItem('insurisk_user');
        return saved ? JSON.parse(saved) : null;
    });
    const [isAuthenticated, setIsAuthenticated] = useState(!!currentUser);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Sync isAuthenticated with currentUser
    useEffect(() => {
        setIsAuthenticated(!!currentUser);
    }, [currentUser]);

    const handleLogin = (userData) => {
        setCurrentUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('insurisk_user', JSON.stringify(userData));
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setCurrentUser(null);
        localStorage.removeItem('insurisk_user');
    };

    const navItems = [
        { id: 'dashboard', label: 'Monitor', icon: LayoutDashboard },
        { id: 'risk', label: 'Underwriting', icon: ShieldAlert },
        { id: 'registry', label: 'Registry', icon: Database },
        { id: 'reports', label: 'Analytics', icon: FileText },
    ];

    if (!isAuthenticated) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            {/* Top Professional Navigation */}
            <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20">
                        <div className="flex items-center gap-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-brand-100">
                                    <Globe size={22} />
                                </div>
                                <span className="text-xl font-extrabold tracking-tight text-slate-800">
                                    InsuRisk <span className="text-brand-600">AI</span>
                                </span>
                            </div>

                            {/* Desktop Nav */}
                            <div className="hidden md:flex items-center gap-1">
                                {navItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveTab(item.id)}
                                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === item.id
                                            ? 'bg-brand-50 text-brand-700 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                                            }`}
                                    >
                                        <item.icon size={18} className={activeTab === item.id ? 'text-brand-600' : 'text-slate-400'} />
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="hidden lg:flex items-center bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 w-64 text-slate-400 focus-within:ring-2 focus-within:ring-brand-500/20 transition-all">
                                <Search size={16} />
                                <input type="text" placeholder="Search insights..." className="bg-transparent border-none outline-none text-sm ml-2 w-full text-slate-700" />
                            </div>

                            <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors relative">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                            </button>

                            <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block" />

                            <div className="flex items-center gap-3 pl-2 group">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-brand-600 group-hover:text-white transition-all shadow-sm">
                                    <UserIcon size={20} />
                                </div>
                                <div className="hidden sm:block text-left mr-4">
                                    <p className="text-xs font-bold text-slate-800 leading-tight capitalize">{currentUser?.user || 'Expert'}</p>
                                    <p className="text-[10px] font-black text-brand-600 uppercase tracking-widest">{currentUser?.role || 'Actuary'}</p>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 px-4 py-2 bg-rose-50 hover:bg-rose-100 rounded-xl text-rose-600 transition-all border border-rose-100"
                                >
                                    <LogOut size={16} />
                                    <span className="text-xs font-black uppercase tracking-wider">Logout</span>
                                </button>
                            </div>

                            {/* Mobile Menu Toggle */}
                            <button
                                className="md:hidden p-2 text-slate-500"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Nav Dropdown */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-2">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setActiveTab(item.id);
                                    setIsMobileMenuOpen(false);
                                }}
                                className={`w-full flex items-center gap-4 p-4 rounded-2xl text-sm font-bold ${activeTab === item.id ? 'bg-brand-50 text-brand-700' : 'text-slate-500'
                                    }`}
                            >
                                <item.icon size={20} />
                                {item.label}
                            </button>
                        ))}
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-4 p-4 rounded-2xl text-sm font-bold text-rose-600 hover:bg-rose-50 transition-all"
                        >
                            <LogOut size={20} />
                            Logout Session
                        </button>
                    </div>
                )}
            </nav>

            {/* Centered Main Content Area */}
            <main className="flex-1 overflow-y-auto py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white/50 backdrop-blur-md rounded-[48px] p-1 border border-white">
                        <div className="bg-white rounded-[47px] p-6 lg:p-12 shadow-2xl shadow-slate-200/40 border border-slate-200/20 overflow-hidden">
                            {activeTab === 'dashboard' && <FraudDashboard />}
                            {activeTab === 'risk' && <RiskForm />}
                            {activeTab === 'registry' && <RegistryManagement />}
                            {activeTab === 'reports' && <ActuarialReports />}
                        </div>
                    </div>

                    <footer className="mt-16 py-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                        <div className="flex gap-8">
                            <span>&copy; 2026 InsuRisk Global AI</span>
                            <span className="text-slate-200">|</span>
                            <span className="text-slate-300">Compliance v2.8 Ready</span>
                        </div>
                        <div className="flex items-center gap-6">
                            <button className="hover:text-brand-600 transition-colors">Privacy Protocol</button>
                            <button className="hover:text-brand-600 transition-colors">Security Audit</button>
                        </div>
                    </footer>
                </div>
            </main>
        </div>
    );
};

export default App;
