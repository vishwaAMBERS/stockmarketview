import React, { useState } from 'react';
import { Search, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const CompanyTable = ({ companies }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCompanies = companies.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-surface/30 backdrop-blur-xl rounded-2xl border border-white/5 shadow-glass overflow-hidden transition-all duration-300 hover:border-white/10">
            <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h3 className="text-xl font-bold bg-slate-800/10 inline-block text-white">Market Directory</h3>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search symbol or company..."
                        className="pl-10 pr-4 py-2 bg-slate-900/50 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-400 w-full md:w-64 transition-colors"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-muted text-xs uppercase bg-white/5">
                            <th className="p-4 font-semibold">Symbol</th>
                            <th className="p-4 font-semibold">Company Name</th>
                            <th className="p-4 font-semibold text-right">Price</th>
                            <th className="p-4 font-semibold text-right">Change</th>
                            <th className="p-4 font-semibold text-right">Volume</th>
                            <th className="p-4 font-semibold text-right">Mkt Cap</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {filteredCompanies.length > 0 ? (
                            filteredCompanies.map((company) => (
                                <tr key={company.id} className="hover:bg-surface/50 transition-all duration-300 group hover:scale-[1.01]">
                                    <td className="p-4 font-bold text-cyan-400 group-hover:text-cyan-300">{company.symbol}</td>
                                    <td className="p-4 text-white font-medium">{company.name}</td>
                                    <td className="p-4 text-right text-white">₹{company.price.toLocaleString()}</td>
                                    <td className="p-4 text-right">
                                        <span className={`inline-flex items-center gap-1 ${company.percent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                            {company.percent >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                            {Math.abs(company.percent)}%
                                        </span>
                                    </td>
                                    <td className="p-4 text-right text-muted">{company.volume}</td>
                                    <td className="p-4 text-right text-muted">₹{company.cap}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="p-8 text-center text-muted">No companies found matching "{searchTerm}"</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CompanyTable;
