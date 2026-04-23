import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchStockData } from '../api/stockApi';

const StockChart = ({ symbol, data: fallbackData }) => {
    const [chartData, setChartData] = useState(fallbackData || []);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Fetch data if symbol is provided or no fallback data exists
        const shouldFetch = symbol || (!fallbackData || fallbackData.length === 0);
        
        if (shouldFetch) {
            const loadData = async () => {
                setLoading(true);
                try {
                    const data = await fetchStockData(symbol || "IBM");
                    if (data && data.length > 0) {
                        setChartData(data);
                    }
                } catch (error) {
                    console.error("Failed to fetch chart data:", error);
                } finally {
                    setLoading(false);
                }
            };
            loadData();
        }
    }, [symbol, fallbackData]);

    if (loading) {
        return (
            <div className="w-full h-[300px] flex items-center justify-center">
                <div className="text-slate-400 animate-pulse font-medium">Loading chart data...</div>
            </div>
        );
    }

    // Determine the keys dynamically to support both mock data (time/value) and API data (date/price)
    const xDataKey = chartData.length > 0 && chartData[0].date ? "date" : "time";
    const yDataKey = chartData.length > 0 && chartData[0].price !== undefined ? "price" : "value";

    return (
        <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis
                        dataKey={xDataKey}
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        minTickGap={20}
                    />
                    <YAxis
                        domain={['auto', 'auto']}
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        width={40}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#1e293b',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            color: '#fff'
                        }}
                        itemStyle={{ color: '#38bdf8' }}
                        labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
                    />
                    <Area
                        type="monotone"
                        dataKey={yDataKey}
                        stroke="#38bdf8"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default StockChart;
