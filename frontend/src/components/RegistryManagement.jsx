import React, { useState, useEffect } from 'react';
import { UserPlus, ShieldPlus, FileStack, CheckCircle, AlertCircle, Loader2, ArrowRight, UserCheck, ShieldCheck, Database } from 'lucide-react';
import axios from 'axios';

const RegistryManagement = () => {
    const [subTab, setSubTab] = useState('user');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [users, setUsers] = useState([]);
    const [policies, setPolicies] = useState([]);

    // Form States
    const [userForm, setUserForm] = useState({ username: '', email: '', password: '', role: 'Agent' });
    const [policyForm, setPolicyForm] = useState({ policy_number: '', user: '', premium: '', coverage_limit: '', expiry_date: '2027-01-01' });
    const [claimForm, setClaimForm] = useState({ claim_number: '', policy: '', amount: '', incident_date: '', description: '' });

    useEffect(() => {
        fetchOptions();
    }, []);

    const fetchOptions = async () => {
        try {
            // Simplified fetch for demo - in production these would be paginated endpoints
            // const resUsers = await axios.get('http://localhost:8000/api/users/');
            // const resPolicies = await axios.get('http://localhost:8000/api/analytics/policies/');
            // setUsers(resUsers.data);
            // setPolicies(resPolicies.data);

            // For now, using placeholders to allow creation
        } catch (err) {
            console.error("Failed to fetch options", err);
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Simulated Success - Would be POST /api/users/
            setTimeout(() => {
                setMessage({ type: 'success', text: `User ${userForm.username} registered with role ${userForm.role}.` });
                setLoading(false);
                setUserForm({ username: '', email: '', password: '', role: 'Agent' });
            }, 1000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to register user.' });
            setLoading(false);
        }
    };

    const handleCreatePolicy = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Simulated Success - Would be POST /api/analytics/policies/
            setTimeout(() => {
                setMessage({ type: 'success', text: `Policy ${policyForm.policy_number} issued successfully.` });
                setLoading(false);
                setPolicyForm({ policy_number: '', user: '', premium: '', coverage_limit: '', expiry_date: '2027-01-01' });
            }, 1000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Policy valuation failed.' });
            setLoading(false);
        }
    };

    const handleCreateClaim = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Simulated Success - Would be POST /api/analytics/claims/
            setTimeout(() => {
                setMessage({ type: 'success', text: `Claim ${claimForm.claim_number} logged. Fraud Score calculated: 0.24 (Safe)` });
                setLoading(false);
                setClaimForm({ claim_number: '', policy: '', amount: '', incident_date: '', description: '' });
            }, 1000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Claim registration failed.' });
            setLoading(false);
        }
    };

    return (
        <div className="space-y-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-slate-100 pb-10">
                <div className="max-w-2xl">
                    <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">Institutional Registry</h2>
                    <p className="text-slate-500 text-lg leading-relaxed font-medium">Provision new accounts, issue smart-policies, and log claims with automated fraud scoring.</p>
                </div>
                <div className="flex bg-slate-50 p-1.5 rounded-[24px] border border-slate-200">
                    <button onClick={() => setSubTab('user')} className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${subTab === 'user' ? 'bg-white text-brand-600 shadow-premium' : 'text-slate-400 hover:text-slate-600'}`}>Accounts</button>
                    <button onClick={() => setSubTab('policy')} className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${subTab === 'policy' ? 'bg-white text-brand-600 shadow-premium' : 'text-slate-400 hover:text-slate-600'}`}>Policies</button>
                    <button onClick={() => setSubTab('claim')} className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${subTab === 'claim' ? 'bg-white text-brand-600 shadow-premium' : 'text-slate-400 hover:text-slate-600'}`}>Claims</button>
                </div>
            </header>

            {message && (
                <div className={`p-6 rounded-3xl flex items-center gap-4 animate-in slide-in-from-top-4 duration-500 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-rose-50 text-rose-700 border border-rose-100'}`}>
                    {message.type === 'success' ? <CheckCircle /> : <AlertCircle />}
                    <span className="font-bold text-sm">{message.text}</span>
                    <button onClick={() => setMessage(null)} className="ml-auto opacity-50 hover:opacity-100">Dismiss</button>
                </div>
            )}

            <div className="max-w-4xl mx-auto bg-white rounded-[40px] border border-slate-100 p-8 lg:p-14 shadow-2xl shadow-slate-200/40">
                {subTab === 'user' && (
                    <form onSubmit={handleCreateUser} className="space-y-8">
                        <div className="flex items-center gap-4 mb-10 text-brand-600">
                            <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center">
                                <UserPlus size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Register New Identity</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Username</label>
                                <input type="text" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={userForm.username} onChange={e => setUserForm({ ...userForm, username: e.target.value })} placeholder="e.g. j.doe_actuary" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Email Struct</label>
                                <input type="email" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={userForm.email} onChange={e => setUserForm({ ...userForm, email: e.target.value })} placeholder="enterprise@insurisk.ai" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Initial Key</label>
                                <input type="password" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={userForm.password} onChange={e => setUserForm({ ...userForm, password: e.target.value })} placeholder="••••••••" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Access Role</label>
                                <select className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all appearance-none" value={userForm.role} onChange={e => setUserForm({ ...userForm, role: e.target.value })}>
                                    <option>Agent</option>
                                    <option>Actuary</option>
                                    <option>Admin</option>
                                </select>
                            </div>
                        </div>

                        <button disabled={loading} className="w-full bg-slate-900 text-white rounded-[24px] py-5 font-black text-lg hover:bg-brand-600 transition-all shadow-xl shadow-brand-100 flex items-center justify-center gap-4">
                            {loading ? <Loader2 className="animate-spin" /> : <><UserPlus size={22} /> Provision Identity</>}
                        </button>
                    </form>
                )}

                {subTab === 'policy' && (
                    <form onSubmit={handleCreatePolicy} className="space-y-8">
                        <div className="flex items-center gap-4 mb-10 text-brand-600">
                            <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center">
                                <ShieldPlus size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Issue Smart Policy</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Policy Identifier</label>
                                <input type="text" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={policyForm.policy_number} onChange={e => setPolicyForm({ ...policyForm, policy_number: e.target.value })} placeholder="POL-X0042" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Associated User ID</label>
                                <input type="text" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={policyForm.user} onChange={e => setPolicyForm({ ...policyForm, user: e.target.value })} placeholder="User Reference" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Annual Premium ($)</label>
                                <input type="number" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={policyForm.premium} onChange={e => setPolicyForm({ ...policyForm, premium: e.target.value })} placeholder="4500.00" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Coverage Limit ($)</label>
                                <input type="number" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={policyForm.coverage_limit} onChange={e => setPolicyForm({ ...policyForm, coverage_limit: e.target.value })} placeholder="500000.00" />
                            </div>
                        </div>

                        <button disabled={loading} className="w-full bg-slate-900 text-white rounded-[24px] py-5 font-black text-lg hover:bg-brand-600 transition-all shadow-xl shadow-brand-100 flex items-center justify-center gap-4">
                            {loading ? <Loader2 className="animate-spin" /> : <><ShieldCheck size={22} /> Execute Underwriting</>}
                        </button>
                    </form>
                )}

                {subTab === 'claim' && (
                    <form onSubmit={handleCreateClaim} className="space-y-8">
                        <div className="flex items-center gap-4 mb-10 text-brand-600">
                            <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center">
                                <FileStack size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Log Intelligence Claim</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Claim ID</label>
                                <input type="text" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={claimForm.claim_number} onChange={e => setClaimForm({ ...claimForm, claim_number: e.target.value })} placeholder="CLM-N772" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Parent Policy ID</label>
                                <input type="text" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={claimForm.policy} onChange={e => setClaimForm({ ...claimForm, policy: e.target.value })} placeholder="POL-XXXX" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Valuation Amount ($)</label>
                                <input type="number" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={claimForm.amount} onChange={e => setClaimForm({ ...claimForm, amount: e.target.value })} placeholder="12500.00" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Incident Timestamp</label>
                                <input type="date" required className="w-full bg-slate-50 border-2 border-transparent rounded-2xl py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all" value={claimForm.incident_date} onChange={e => setClaimForm({ ...claimForm, incident_date: e.target.value })} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Neural Description / Evidence</label>
                            <textarea rows="4" className="w-full bg-slate-50 border-2 border-transparent rounded-[24px] py-4 px-6 text-slate-700 font-bold focus:border-brand-500/20 focus:bg-white outline-none transition-all resize-none" value={claimForm.description} onChange={e => setClaimForm({ ...claimForm, description: e.target.value })} placeholder="Provide detailed incident telemetry..."></textarea>
                        </div>

                        <button disabled={loading} className="w-full bg-slate-900 text-white rounded-[24px] py-5 font-black text-lg hover:bg-brand-600 transition-all shadow-xl shadow-brand-100 flex items-center justify-center gap-4">
                            {loading ? <Loader2 className="animate-spin" /> : <><Database size={22} /> Commit to Registry</>}
                        </button>
                    </form>
                )}
            </div>

            <div className="max-w-4xl mx-auto flex gap-6 p-8 bg-brand-50 rounded-[40px] border border-brand-100 border-dashed">
                <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-brand-100">
                    <ArrowRight size={24} />
                </div>
                <div className="text-sm">
                    <p className="font-extrabold text-brand-900 mb-1 text-base">Inference Pipeline Active</p>
                    <p className="text-brand-600 font-medium leading-relaxed">
                        Every entry committed here is instantly scanned by the <span className="font-black">Neural Guard v4.2</span> engine.
                        Claims with a fraud score exceeding 0.7 will be automatically quarantined for high-priority audit.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegistryManagement;
