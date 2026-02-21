import React from 'react';
import { Star, MapPin, Wifi, Coffee, Dumbbell, Waves, ParkingCircle } from 'lucide-react';
import { Hotel } from '../types';
import { motion } from 'motion/react';

interface HotelCardProps {
  hotel: Hotel;
  onReserve: (hotel: Hotel) => void;
}

const amenityIcons: Record<string, React.ReactNode> = {
  'Wi-Fi': <Wifi size={14} />,
  'Café da Manhã': <Coffee size={14} />,
  'Academia': <Dumbbell size={14} />,
  'Piscina': <Waves size={14} />,
  'Estacionamento': <ParkingCircle size={14} />,
};

export const HotelCard: React.FC<HotelCardProps> = ({ hotel, onReserve }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={hotel.images[0]}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star size={14} className="text-amber-500 fill-amber-500" />
          <span className="text-sm font-bold text-slate-900">{hotel.stars}</span>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-slate-700 transition-colors truncate">
            {hotel.name}
          </h3>
          <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
            <MapPin size={14} />
            <span className="truncate">{hotel.address}</span>
          </div>
        </div>

        <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">
          {hotel.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span key={amenity} className="flex items-center gap-1 px-2 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded-md border border-slate-100">
              {amenityIcons[amenity] || null}
              {amenity}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block uppercase font-bold tracking-widest">A partir de</span>
            <span className="text-2xl font-black text-slate-950">R$ {hotel.price.toFixed(2)}</span>
            <span className="text-slate-400 text-xs ml-1">/noite</span>
          </div>
          <button 
            onClick={() => onReserve(hotel)}
            className="bg-slate-950 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
          >
            Reservar
          </button>
        </div>
      </div>
    </motion.div>
  );
};
