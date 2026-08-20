import React from 'react';

const PartnerCard = ({ logo, name }) => {
  return (
    <div className="flex items-center justify-center p-8 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
      <img src={logo} alt={name} className="h-8 md:h-10 w-auto object-contain" />
    </div>
  );
};

export default PartnerCard;
