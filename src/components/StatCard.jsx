import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import classNames from 'classnames';

const StatCard = ({ title, value, change, percent, isUp, icon: Icon }) => {
    return (
        <div className="bg-surface/30 backdrop-blur-xl p-5 rounded-2xl hover:bg-surface/50 transition-all duration-300 border border-white/5 hover:border-white/10 shadow-glass hover:shadow-glow hover:-translate-y-1 group">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-muted text-sm font-medium mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
                </div>
                {Icon && (
                    <div className="p-2 rounded-lg bg-slate-800/50 text-cyan-400 group-hover:scale-110 transition-transform">
                        <Icon size={20} />
                    </div>
                )}
            </div>

            <div className="flex items-center gap-2">
                <span className={classNames(
                    "flex items-center text-xs font-bold px-2 py-1 rounded-full",
                    isUp ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                )}>
                    {isUp ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                    {Math.abs(percent)}%
                </span>
                <span className="text-muted text-xs">
                    {isUp ? '+' : ''}{change} today
                </span>
            </div>
        </div>
    );
};

export default StatCard;
