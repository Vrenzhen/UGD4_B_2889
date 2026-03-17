import React from 'react';
import { LuCircleHelp } from "react-icons/lu";

const MemoryCard = ({ data, flipped, matched, onClickProp }) => {
  if (!data) return null;

  const { id, icon: Icon, color } = data;
  const isVisible = flipped || matched;

  const handleInteraction = () => {
    if (!isVisible) {
      onClickProp(id);
    }
  };

  return (
    <div 
      className="relative w-20 h-20 sm:w-24 sm:h-24 perspective-1000 transition-transform duration-200 cursor-pointer animate-float"
      onClick={handleInteraction}
      style={{ perspective: '1000px' }}
    >
      <div 
        className="relative w-full h-full transition-transform duration-700 preserve-3d"
        style={{
          transformStyle: 'preserve-3d',
          transform: isVisible ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        
        {/* Sisi Belakang (Tertutup) */}
        <div 
          className="absolute inset-0 flex items-center justify-center rounded-2xl bg-blue-600 border-b-4 border-indigo-800 shadow-xl"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <LuCircleHelp className="text-slate-400 text-4xl opacity-50" />
        </div>

        {/* Sisi Depan (Terbuka) */}
        <div 
          className={`absolute inset-0 flex items-center justify-center rounded-2xl bg-slate-50 border-2 ${
            matched ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100'
          }`}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className={isVisible ? 'animate-pulse' : ''}>
            {Icon && <Icon size={40} color={color} />}
          </div>
        </div>

      </div>
    </div>
  );
};

export default MemoryCard;
