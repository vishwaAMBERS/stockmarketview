import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TrendingUp, PieChart, Newspaper, User, Menu, X } from 'lucide-react';
import classNames from 'classnames';
import '../index.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Dashboard', path: '/', icon: <TrendingUp size={18} /> },
        { name: 'Companies', path: '/companies', icon: <PieChart size={18} /> },
        { name: 'News', path: '/news', icon: <Newspaper size={18} /> },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-dark/60 backdrop-blur-xl border-b border-white/5 shadow-glass transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight group">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-white shadow-glow group-hover:rotate-12 transition-transform duration-300">
                        <TrendingUp size={20} />
                    </div>
                    <span className="text-gradient transition-opacity group-hover:opacity-80">TradeView</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={classNames(
                                "relative flex items-center gap-2 text-sm font-medium transition-all duration-300 hover:text-accent-primary group",
                                location.pathname === link.path ? "text-accent-primary" : "text-muted"
                            )}
                        >
                            <span className="transform group-hover:-translate-y-0.5 transition-transform duration-300">{link.icon}</span>
                            {link.name}
                            {location.pathname === link.path && (
                                <span className="absolute -bottom-6 left-0 w-full h-[2px] bg-accent-primary shadow-[0_0_8px_rgba(56,189,248,0.8)] rounded-t-md"></span>
                            )}
                        </Link>
                    ))}
                </div>

                {/* Profile / Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <button className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors border border-white/5">
                        <User size={20} className="text-slate-400" />
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-slate-400 hover:text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass border-t border-white/10 absolute w-full p-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={classNames(
                                "flex items-center gap-3 p-3 rounded-lg transition-colors",
                                location.pathname === link.path ? "bg-cyan-500/10 text-cyan-400" : "hover:bg-white/5 text-slate-400"
                            )}
                        >
                            {link.icon}
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
