import React from 'react';

const StatCard = ({ icon: Icon, value, label }) => {
  return (
    <div className="flex items-center gap-5">
      <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
        <Icon className="text-white" size={32} />
      </div>
      <div>
        <h4 className="text-3xl md:text-4xl font-bold text-white">{value}</h4>
        <p className="text-white/70 text-sm md:text-base font-medium">{label}</p>
      </div>
    </div>
  );
};

export default StatCard;
