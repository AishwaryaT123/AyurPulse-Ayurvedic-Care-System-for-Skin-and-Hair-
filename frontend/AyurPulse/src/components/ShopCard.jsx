import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

/* ── Data helpers (logic only, no UI changes) ── */

// Returns address string or a meaningful fallback
const getAddress = (shop) => {
  const addr = shop.address;
  if (addr && typeof addr === 'string' && addr.trim() && addr !== 'Address not listed') {
    return addr.trim();
  }
  return 'Address not available';
};

// "View on Map" — Google Maps Search URL: shows shop name + location
const getMapUrl = (shop) => {
  if (shop.latitude && shop.longitude) {
    const name = shop.name?.trim();
    if (name) {
      // query=NAME+LAT,LNG → Google Maps searches and labels the result with the shop name
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}+${shop.latitude},${shop.longitude}`;
    }
    // Fallback: no name → just drop a plain coordinate pin
    return `https://www.google.com/maps?q=${shop.latitude},${shop.longitude}`;
  }
  return shop.maps_link || '#';
};

// "Get Directions" — routes to destination labeled with shop name
const getDirectionUrl = (shop) => {
  if (shop.latitude && shop.longitude) {
    const name = shop.name?.trim();
    if (name) {
      // destination=NAME+LAT,LNG → Google Maps shows the shop name as waypoint label
      return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(name)}+${shop.latitude},${shop.longitude}`;
    }
    return `https://www.google.com/maps/dir/?api=1&destination=${shop.latitude},${shop.longitude}`;
  }
  return '#';
};

export default function ShopCard({ shop, index, isActive, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`group relative bg-white rounded-2xl border overflow-hidden cursor-pointer transition-all duration-300 ease-out
        ${isActive
          ? 'border-emerald-400 shadow-2xl shadow-emerald-100/60 -translate-y-1.5 ring-2 ring-emerald-300/50'
          : 'border-gray-100 shadow-md hover:shadow-xl hover:shadow-emerald-100/40 hover:-translate-y-1 hover:border-emerald-200'
        }
      `}
    >
      {/* Top gradient accent */}
      <div className={`h-1.5 bg-gradient-to-r transition-all duration-300 ${isActive ? 'from-emerald-400 via-teal-300 to-emerald-500' : 'from-emerald-500 via-teal-400 to-emerald-600'}`} />

      <div className="p-5">
        {/* Header Row: Icon + Distance */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${isActive ? 'bg-emerald-100 border border-emerald-200' : 'bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100'}`}>
              <span className="text-xl">🌿</span>
            </div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              #{index + 1}
            </span>
          </div>

          {/* Distance Badge */}
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-colors duration-300 ${isActive ? 'bg-emerald-100 border-emerald-300 text-emerald-700' : 'bg-emerald-50 border-emerald-100 text-emerald-600 group-hover:bg-emerald-100'}`}>
            <Navigation className="w-3 h-3" />
            {shop.distance}
          </div>
        </div>

        {/* Shop Name */}
        <h3 className={`text-base font-bold mb-2 transition-colors duration-200 leading-snug ${isActive ? 'text-emerald-700' : 'text-gray-900 group-hover:text-emerald-700'}`}>
          {shop.name}
        </h3>

        {/* Address */}
        <div className="flex items-start gap-2 mb-5">
          <MapPin className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
            {getAddress(shop)}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={getMapUrl(shop)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-500 active:scale-95 transition-all shadow-sm shadow-emerald-200 group/btn"
          >
            <ExternalLink className="w-3.5 h-3.5 group-hover/btn:rotate-12 transition-transform" />
            View on Map
          </a>
          <a
            href={getDirectionUrl(shop)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-white border-2 border-emerald-200 text-emerald-700 text-xs font-bold rounded-xl hover:bg-emerald-50 hover:border-emerald-400 active:scale-95 transition-all"
          >
            <Navigation className="w-3.5 h-3.5" />
            Directions
          </a>
        </div>
      </div>

      {/* Active left accent bar */}
      {isActive && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-l-2xl" />
      )}
    </div>
  );
}
