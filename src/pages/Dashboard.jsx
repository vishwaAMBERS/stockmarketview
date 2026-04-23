import React from 'react';
import { Activity, TrendingUp, BarChart2, DollarSign } from 'lucide-react';
import StatCard from '../components/StatCard';
import StockChart from '../components/StockChart';
import { INDICES, STOCK_DATA } from '../data/mockData';

const Dashboard = () => {
    return (
        <div className="flex flex-col gap-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-primary to-white animate-float">Market Overview</h1>
                    <p className="text-muted mt-1">Live market status and performance</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    <span className="text-sm font-medium text-green-400">Market Open</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="NIFTY 50" value="24,350.50" change="125.40" percent={0.52} isUp={true} icon={Activity} />
                <StatCard title="SENSEX" value="80,100.20" change="450.80" percent={0.57} isUp={true} icon={TrendingUp} />
                <StatCard title="BANK NIFTY" value="52,400.10" change="-120.50" percent={-0.23} isUp={false} icon={DollarSign} />
                <StatCard title="IT INDEX" value="38,900.75" change="310.20" percent={0.80} isUp={true} icon={BarChart2} />
            </div>

            {/* Main Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-surface/30 backdrop-blur-xl rounded-2xl p-6 border border-white/5 shadow-glass transition-all duration-300 hover:border-white/10">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-white">IBM Performance</h3>
                        <div className="flex gap-2 text-xs">
                            {['1D', '1W', '1M', '1Y'].map(t => (
                                <button key={t} className={`px-3 py-1 rounded-lg ${t === '1D' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                    <StockChart symbol="IBM" />
                </div>

                {/* Market Movers / Side Panel */}
                <div className="bg-surface/30 backdrop-blur-xl rounded-2xl p-6 border border-white/5 shadow-glass transition-all duration-300 hover:border-white/10 flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-white mb-2">Market Movers</h3>

                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-surface/30 border border-white/5 hover:border-accent-primary/30 hover:bg-surface/60 hover:-translate-x-1 hover:shadow-glow transition-all duration-300 cursor-pointer group">
                            <div>
                                <p className="font-bold text-white group-hover:text-accent-primary transition-colors">RELIANCE</p>
                                <p className="text-xs text-muted">Energy</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-white">2,980.50</p>
                                <p className="text-xs text-green-400">+0.51%</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-surface/30 border border-white/5 hover:border-accent-primary/30 hover:bg-surface/60 hover:-translate-x-1 hover:shadow-glow transition-all duration-300 cursor-pointer group flex items-center">
                            <div>
                                <p className="font-bold text-white group-hover:text-accent-primary transition-colors">HDFCBANK</p>
                                <p className="text-xs text-muted">Banking</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-white">1,650.75</p>
                                <p className="text-xs text-red-400">-0.62%</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-surface/30 border border-white/5 hover:border-accent-primary/30 hover:bg-surface/60 hover:-translate-x-1 hover:shadow-glow transition-all duration-300 cursor-pointer group">
                            <div>
                                <p className="font-bold text-white group-hover:text-accent-primary transition-colors">TCS</p>
                                <p className="text-xs text-muted">IT Services</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-white">4,120.00</p>
                                <p className="text-xs text-green-400">+1.10%</p>
                            </div>
                        </div>
                    </div>

                    <button className="mt-auto w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm hover:opacity-90 transition-opacity">
                        View All Stocks
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
