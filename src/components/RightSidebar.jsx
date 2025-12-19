import React from 'react';
import { Plus, Grip, RotateCcw, Check, Droplet, Crown, Download } from 'lucide-react';

const RightSidebar = () => {
    return (
        <aside className="h-full flex flex-col gap-6 pt-2">
            {/* Header */}
            <div className="flex justify-between items-center mb-2">
                <button className="w-8 h-8 rounded-full border border-dashed border-blue-400 flex items-center justify-center text-blue-500 hover:bg-blue-50">
                    <Plus size={16} />
                </button>
                <h2 className="font-bold text-slate-800">General information</h2>
                <button className="text-gray-400 hover:text-slate-600">
                    <Grip size={18} />
                </button>
            </div>

            {/* PH Gauge Card */}
            <div className="bg-blue-500 rounded-2xl py-10 text-white text-center relative overflow-hidden shadow-lg shadow-blue-200">
                {/* Background decorative circles could go here */}

                <div className="flex justify-center items-center gap-2 mb-2">
                    <span className="font-semibold text-lg">Water pH</span>
                    <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-medium">87%</span>
                </div>
                <p className="text-blue-100 text-xs px-4 mb-4 opacity-80">The pH capacity of the water complies with the norms</p>

                {/* Gauge Visual Mock */}
                <div className="relative h-32 w-full flex justify-center items-center">
                    <div className="w-40 h-40 rounded-full border-[1.5rem] border-white/20 border-b-transparent rotate-[-45deg] absolute top-0"></div>
                    <div className="w-40 h-40 rounded-full border-[1.5rem] border-white border-l-transparent border-t-transparent border-b-transparent rotate-[45deg] absolute top-0"></div>
                    <div className="absolute top-[40%]">
                        <span className="text-3xl font-bold">8.3</span>
                        <div className="text-sm opacity-80">pH</div>
                    </div>
                </div>
            </div>

            {/* Save the Planet Section */}
            <div className="flex-1">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-800">Save the planet</h3>
                    <RotateCcw size={16} className="text-gray-400 cursor-pointer" />
                </div>

                <div className="space-y-6">
                    {/* Item 1 */}
                    <div className="flex items-center gap-4">
                        <div className="p-2">
                            <span className="text-xl">🛠️</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm text-slate-800">Shower is better!</h4>
                            <p className="text-xs text-gray-400">Swap a shower for a bath</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white shadow-md shadow-green-200">
                            <Check size={16} />
                        </div>
                    </div>
                    <div className="h-[1px] bg-gray-100 w-full ml-12"></div>

                    {/* Item 2 */}
                    <div className="flex items-center gap-4">
                        <div className="p-2">
                            <span className="text-xl text-blue-400"><Droplet size={20} fill="currentColor" /></span>
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm text-slate-800">Water saving</h4>
                            <p className="text-xs text-gray-400">Save 200 gal of water</p>
                        </div>
                        <div className="bg-blue-500 text-white text-xs font-bold py-1 px-2 rounded-lg">
                            19%
                        </div>
                    </div>
                    <div className="h-[1px] bg-gray-100 w-full ml-12"></div>

                    {/* Item 3 */}
                    <div className="flex items-center gap-4">
                        <div className="p-2">
                            <span className="text-xl">👑</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm text-slate-800">Charity</h4>
                            <p className="text-xs text-gray-400">Donate over $100 to support W...</p>
                        </div>
                        <div className="bg-blue-500 text-white text-xs font-bold py-1 px-2 rounded-lg">
                            47%
                        </div>
                    </div>
                    <div className="h-1 bg-blue-100 w-full rounded-full mt-2 relative overflow-hidden">
                        <div className="absolute left-0 top-0 h-full bg-blue-500 w-[47%]"></div>
                    </div>
                </div>
            </div>

            {/* Reward Card */}
            <div className="bg-blue-300 rounded-[2rem] p-6 text-center text-white mt-auto mb-4 relative overflow-hidden">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-300 via-blue-400 to-blue-500 opacity-90"></div>

                <div className="relative z-10">
                    <h4 className="font-bold mb-1">Get reward!</h4>
                    <p className="text-xs opacity-80 mb-4">Discount card in Makifov store</p>

                    <button className="bg-white/20 hover:bg-white/30 transition-colors w-full py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 backdrop-blur-sm">
                        <Download size={14} /> Download
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default RightSidebar;
