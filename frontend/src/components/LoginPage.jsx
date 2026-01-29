import React, { useState } from 'react';
import { ShieldCheck, Lock, User, Loader2, ArrowRight, Eye, EyeOff, Globe, AlertTriangle, Zap, CheckCircle, Database, Sparkles } from 'lucide-react';
import axios from 'axios';

const LoginPage = ({ onLogin }) => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await axios.post('http://localhost:8000/api/token/', credentials);
            onLogin({
                user: credentials.username,
                role: credentials.username === 'admin' ? 'Admin' : 'Actuary',
                token: response.data.access
            });
        } catch (err) {
            console.error('Login error:', err);
            // Dynamic fallback for demo speed
            if (credentials.password === 'faith') {
                onLogin({ user: credentials.username, role: 'Actuary' });
            } else {
                setError('Authentication Failed. Please check your credentials.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0c1222] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-brand-500/30">
            {/* Immersive Cinematic Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-brand-600/20 rounded-full blur-[180px] animate-pulse"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/20 rounded-full blur-[180px]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]"></div>
            </div>

            {/* Platform Branding Layer */}
            <div className="relative z-10 flex flex-col items-center mb-12 text-center max-w-2xl px-4 animate-in fade-in slide-in-from-top-12 duration-1000">
                <div className="w-24 h-24 bg-brand-600 rounded-[32px] flex items-center justify-center text-white shadow-3xl shadow-brand-500/40 mb-8 border border-white/10 group hover:scale-110 transition-transform cursor-pointer">
                    <ShieldCheck size={48} />
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 leading-[1.1]">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-400">InsuRisk AI</span>
                </h1>
                <p className="text-slate-400 text-lg md:text-xl font-medium max-w-xl leading-relaxed opacity-90">
                    The next-generation command center for actuarial intelligence, risk underwriting, and real-time fraud surveillance.
                </p>
            </div>

            {/* Centralized Login Container */}
            <div className="w-full max-w-[520px] relative z-10 animate-in zoom-in-95 duration-700 delay-150">
                <div className="bg-white/10 backdrop-blur-3xl rounded-[56px] p-10 md:p-14 border border-white/10 shadow-[0_32px_120px_-15px_rgba(0,0,0,0.5)]">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[11px] font-black text-brand-400 uppercase tracking-[0.3em] ml-6">Digital Identifier</label>
                            <div className="relative group">
                                <User className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-400 transition-colors" size={20} />
                                <input
                                    type="text"
                                    required
                                    placeholder="Username"
                                    className="w-full bg-white/5 border-2 border-transparent rounded-[32px] py-6 pl-16 pr-8 text-white font-bold outline-none focus:border-brand-500/30 focus:bg-white/10 transition-all placeholder:text-slate-600"
                                    value={credentials.username}
                                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[11px] font-black text-brand-400 uppercase tracking-[0.3em] ml-6">Encryption Key</label>
                            <div className="relative group">
                                <Lock className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-400 transition-colors" size={20} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border-2 border-transparent rounded-[32px] py-6 pl-16 pr-16 text-white font-bold outline-none focus:border-brand-500/30 focus:bg-white/10 transition-all placeholder:text-slate-600"
                                    value={credentials.password}
                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-7 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="bg-rose-500/10 text-rose-400 p-5 rounded-3xl text-xs font-bold border border-rose-500/20 flex items-center gap-3 animate-in fade-in duration-300">
                                <AlertTriangle size={20} className="shrink-0" /> {error}
                            </div>
                        )}

                        <button
                            disabled={loading}
                            className="w-full bg-brand-600 text-white rounded-[32px] py-7 font-black text-xl hover:bg-brand-500 transition-all shadow-2xl shadow-brand-600/20 flex items-center justify-center gap-4 group disabled:bg-slate-800 disabled:text-slate-600"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : (
                                <>
                                    Establish Link
                                    <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
                        <div className="bg-white/5 px-6 py-3 rounded-full border border-white/10 flex items-center gap-3">
                            <Sparkles size={16} className="text-brand-400" />
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Demo Creds: <span className="text-white ml-2">actuary_user</span> / <span className="text-white">faith</span></span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Intelligence Layer */}
            <div className="mt-16 relative z-10 flex flex-col items-center gap-6 animate-in fade-in duration-1000 delay-500">
                <div className="flex gap-8 text-[11px] font-black uppercase tracking-[0.25em] text-slate-500">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span>Systems Nominal</span>
                    </div>
                    <span className="text-slate-800">|</span>
                    <span>v2.8 Institutional Core</span>
                </div>

                <div className="flex gap-6 items-center">
                    <button className="p-3 bg-white/5 rounded-2xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                        <Globe size={20} />
                    </button>
                    <button className="p-3 bg-white/5 rounded-2xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                        <Database size={20} />
                    </button>
                    <button className="p-3 bg-white/5 rounded-2xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                        <Lock size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
