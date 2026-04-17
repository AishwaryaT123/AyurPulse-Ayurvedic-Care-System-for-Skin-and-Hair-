import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

/* ── Data helpers (mirrors ShopCard logic) ── */

const getAddress = (shop) => {
  const addr = shop.address;
  if (addr && typeof addr === 'string' && addr.trim() && addr !== 'Address not listed') {
    return addr.trim();
  }
  return 'Address not available';
};

const getMapUrl = (shop) => {
  if (shop.latitude && shop.longitude) {
    const name = shop.name?.trim();
    if (name) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}+${shop.latitude},${shop.longitude}`;
    }
    return `https://www.google.com/maps?q=${shop.latitude},${shop.longitude}`;
  }
  return shop.maps_link || '#';
};

// Fix Leaflet's default icon issue in Vite builds
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom colored marker icons
const shopIcon = new L.Icon({
  iconUrl:      'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl:    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize:     [25, 41],
  iconAnchor:   [12, 41],
  popupAnchor:  [1, -34],
  shadowSize:   [41, 41],
});

const activeShopIcon = new L.Icon({
  iconUrl:      'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
  shadowUrl:    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize:     [30, 49],
  iconAnchor:   [15, 49],
  popupAnchor:  [1, -40],
  shadowSize:   [41, 41],
});

const userIcon = new L.Icon({
  iconUrl:      'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl:    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize:     [25, 41],
  iconAnchor:   [12, 41],
  popupAnchor:  [1, -34],
  shadowSize:   [41, 41],
});

// Flies map to new center when location changes
function MapController({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo([center.lat, center.lng], 13, { animate: true, duration: 1.2 });
    }
  }, [center, map]);
  return null;
}

export default function MapComponent({ shops, userLocation, activeShopIndex, onMarkerClick }) {
  if (!userLocation) return null;

  const center = [userLocation.lat, userLocation.lng];

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
      zoomControl={true}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapController center={userLocation} />

      {/* User location accuracy circle */}
      <Circle
        center={center}
        radius={250}
        pathOptions={{
          color: '#3b82f6',
          fillColor: '#93c5fd',
          fillOpacity: 0.25,
          weight: 2,
        }}
      />

      {/* User location marker */}
      <Marker position={center} icon={userIcon}>
        <Popup>
          <div className="text-sm">
            <p className="font-bold text-blue-700 mb-0.5">📍 Your Location</p>
            <p className="text-gray-500 text-xs">
              {userLocation.lat.toFixed(5)}, {userLocation.lng.toFixed(5)}
            </p>
          </div>
        </Popup>
      </Marker>

      {/* Shop markers */}
      {shops.map((shop, index) => (
        <Marker
          key={index}
          position={[shop.latitude, shop.longitude]}
          icon={activeShopIndex === index ? activeShopIcon : shopIcon}
          eventHandlers={{
            click: () => onMarkerClick(index),
          }}
        >
          <Popup>
            <div className="min-w-[180px]">
              <p className="font-bold text-gray-900 text-sm mb-1 leading-snug">
                {shop.name}
              </p>
              <p className="text-gray-500 text-xs mb-2 leading-relaxed">
                {getAddress(shop)}
              </p>
              <div className="flex items-center gap-2">
                <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
                  {shop.distance}
                </span>
                <a
                  href={getMapUrl(shop)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-600 hover:underline font-semibold"
                >
                  Open Maps →
                </a>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
