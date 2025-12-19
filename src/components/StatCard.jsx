import React from 'react';

const StatCard = ({ title, value, subtext, icon, color, statusColor, progress }) => {
    return (
        <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-50 flex flex-col justify-between h-40 min-w-[180px]">
            <div className="flex justify-between items-center">
                <h3 className="text-gray-500 font-semibold text-sm">{title}</h3>
                {icon && <span className="text-lg">{icon}</span>}
            </div>
            <div>
                <div className="text-3xl font-bold text-blue-500 mb-1">{value}</div>
                <div className="text-xs text-gray-400 font-medium">{subtext}</div>
            </div>
            {/* {progress && (
                <div className="mt-3 relative h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className={`absolute left-0 top-0 h-full rounded-full ${color}`}
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            )} */}
        </div>
    );
};

export default StatCard;
