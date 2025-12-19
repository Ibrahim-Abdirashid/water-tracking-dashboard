import React from 'react';
import StatCard from './StatCard';
import { Thermometer, Activity, Droplet, User, Wind } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
    { time: '00:00', uv: 0.2 },
    { time: '01:00', uv: 0.2 },
    { time: '02:00', uv: 0.15 },
    { time: '03:00', uv: 0.12 },
    { time: '04:00', uv: 0.11 },
    { time: '05:00', uv: 0.13 },
    { time: '06:00', uv: 0.14 },
    { time: '07:00', uv: 0.16 },
    { time: '08:00', uv: 0.22 },
    { time: '09:00', uv: 0.25 },
    { time: '10:00', uv: 0.28 },
    { time: '11:00', uv: 0.32 }, // Peak
    { time: '12:00', uv: 0.25 },
    // ... mock data to fill chart
];

const Dashboard = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
                        Water set <span className="text-xl">🎛️</span>
                    </h1>
                    <p className="text-gray-400 text-sm mt-1">Analyze your sensor data</p>
                </div>
                <div className="text-sm text-gray-400 flex items-center gap-1 cursor-pointer hover:text-gray-600">
                    This day <span>⌄</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-6 border-b border-gray-100 pb-1">
                <button className="px-4 py-2 bg-blue-500 text-white text-sm font-semibold rounded-full shadow-sm shadow-blue-200">
                    Process water
                </button>
                <button className="px-4 py-2 text-gray-400 text-sm font-medium hover:text-gray-600">
                    Drinking water
                </button>
            </div>

            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
                <StatCard
                    title="Temperature"
                    value="21°C"
                    subtext="warm water"
                    icon="🌡️"
                    progress={60}
                    color="bg-gradient-to-r from-blue-400 to-orange-400"
                />
                <StatCard
                    title="Pressure"
                    value="1012"
                    subtext="hPa"
                    icon="⏲️"
                // Custom circular indicator needed here ideally
                />
                <StatCard
                    title="kH hardness"
                    value="21kH"
                    subtext="Ca & Mg are normal"
                    icon="🎃"
                // Graph line mock needed
                />
                <div className="bg-white p-5 rounded shadow-sm border border-gray-50 flex flex-col items-center justify-center">
                    <h3 className="text-gray-500 font-medium text-xs absolute top-5 left-5">Nitrogen cycle</h3>
                    <div className="relative w-24 h-24 mt-4">
                        {/* Simple CSS Doughnut mock */}
                        <div className="w-full h-full rounded-full border-4 border-blue-100 flex items-center justify-center relative">
                            <div className="absolute top-0 right-0 w-full h-full rounded-full border-4 border-blue-500 border-l-transparent border-b-transparent transform rotate-45"></div>
                            <div className="text-center">
                                <div className="text-xl font-bold text-blue-500">51%</div>
                                <div className="text-[10px] text-gray-400">N2</div>
                            </div>
                        </div>
                    </div>
                </div>
                <StatCard
                    title="CO₂ content"
                    value="20%"
                    subtext="water is safe"
                    icon="🫧"
                />
            </div>

            {/* Middle Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Process Water Limit */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 col-span-1">
                    <div className="flex justify-between mb-4">
                        <h3 className="font-bold text-slate-800">Process water ❄️</h3>
                        <div className="grid grid-cols-2 gap-1">
                            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Water limit</span>
                            <span className="font-bold text-blue-500">40 gal</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-400">The price of 1 gal:</span>
                            <span className="font-bold text-blue-500">10 $</span>
                        </div>
                        <div className="flex justify-between items-center text-sm pt-2">
                            <span className="text-gray-400">Auto shut off when overused</span>
                            <div className="w-10 h-6 bg-blue-500 rounded-full relative cursor-pointer">
                                <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Purchase Gallons Slider */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 col-span-2">
                    <div className="flex justify-between mb-2">
                        <h3 className="font-bold text-slate-800">Purchase gallones 💰</h3>
                        <div className="flex items-center gap-4">
                            <span className="text-gray-400 text-sm">Price <span className="text-blue-500 font-bold text-lg">290 $</span></span>
                            <button className="bg-blue-600 text-white px-4 py-1.5 rounded-xl text-sm font-semibold shadow-lg shadow-blue-200">Pay</button>
                        </div>
                    </div>
                    <div className="mb-8">
                        <span className="text-gray-400 text-sm">Amount of water</span> <span className="font-bold text-blue-500 text-lg ml-2">29 gal</span>
                    </div>
                    <div className="relative h-2 bg-gray-100 rounded-full mb-6">
                        <div className="absolute left-0 top-0 h-full bg-blue-500 rounded-full w-1/2"></div>
                        <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-4 border-blue-500 rounded-full shadow-md cursor-pointer"></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-300 px-1 font-medium">
                        {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map(v => <span key={v}>{v}</span>)}
                    </div>
                </div>
            </div>

            {/* Bottom Chart */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50 flex-1 min-h-[300px]">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">Water use ✨</h3>
                        <p className="text-gray-400 text-sm mt-1">Average water use per day <span className="text-blue-500 font-bold">5.10 gal</span></p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                        <span>Water saving</span>
                        <div className="w-10 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                            <div className="w-4 h-4 bg-white rounded-full absolute left-1 top-1 shadow-sm"></div>
                        </div>
                    </div>
                </div>

                <div className="h-48 w-full relative">
                    {/* Current Usage Tooltip Mock */}
                    <div className="absolute left-[38%] -top-8 bg-blue-500 text-white text-xs py-1 px-3 rounded-full shadow-lg z-10">
                        Currently used 3.12 gal
                    </div>

                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                            <Tooltip cursor={{ fill: 'transparent' }} />
                            <Bar dataKey="uv" radius={[4, 4, 4, 4]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 11 ? '#3b82f6' : '#93c5fd'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
