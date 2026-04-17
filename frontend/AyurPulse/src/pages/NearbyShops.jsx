import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  MapPin, Navigation, RefreshCw, Loader2, AlertCircle,
  Store, ChevronDown, WifiOff, MapIcon, Search,
} from 'lucide-react';
import api from '../api/axiosConfig';
import ShopCard from '../components/ShopCard';
import MapComponent from '../components/MapComponent';

const RADIUS_OPTIONS = [2, 5, 10, 15, 20]; // Max 20 — backend enforces le=20

/* ─── Skeleton card while loading ─── */
const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden animate-pulse">
    <div className="h-1.5 bg-gradient-to-r from-gray-200 to-gray-100" />
    <div className="p-5 space-y-4">
      <div className="flex justify-between items-start">
        <div className="flex gap-3 items-center">
          <div className="w-11 h-11 bg-gray-200 rounded-xl" />
          <div className="w-6 h-4 bg-gray-200 rounded" />
        </div>
        <div className="w-16 h-6 bg-gray-200 rounded-full" />
      </div>
      <div className="h-5 bg-gray-200 rounded-lg w-3/4" />
      <div className="space-y-2">
        <div className="h-3.5 bg-gray-100 rounded w-full" />
        <div className="h-3.5 bg-gray-100 rounded w-2/3" />
      </div>
      <div className="grid grid-cols-2 gap-2 pt-1">
        <div className="h-10 bg-gray-200 rounded-xl" />
        <div className="h-10 bg-gray-100 rounded-xl" />
      </div>
    </div>
  </div>
);

/* ─── Main Page Component ─── */
export default function NearbyShops() {
  const [shops, setShops]                   = useState([]);
  const [loading, setLoading]               = useState(true);
  const [error, setError]                   = useState(null);
  const [locationStatus, setLocationStatus] = useState('detecting');
  // 'detecting' | 'success' | 'denied' | 'unavailable'
  const [userLocation, setUserLocation]     = useState(null);
  const [radius, setRadius]                 = useState(5);
  const [activeShopIndex, setActiveShopIndex] = useState(null);
  const [showMap, setShowMap]               = useState(true);

  const cardRefs = useRef([]);

  /* ── Fetch shops from backend ── */
  const fetchShops = useCallback(async (lat, lng, rad) => {
    setLoading(true);
    setError(null);
    try {
      // Backend requires radius_km as integer (ge=1, le=20)
      const safeRadius = Math.min(Math.round(rad), 20);
      const response = await api.post('/shops/nearby', {
        latitude:  lat,
        longitude: lng,
        radius_km: safeRadius,
      });

      // ── Frontend safety filter ──────────────────────────────────────────
      // Mirrors backend keyword logic — catches anything the backend may have
      // missed (colleges, hospitals, etc. that slipped the Overpass query)
      const AYURVEDIC_TERMS  = ['ayurved', 'herbal', 'ayush', 'unani', 'panchakarma', 'naturo', 'prakrut', 'herbalist'];
      const EXCLUDED_TERMS   = ['hospital', 'college', 'mahavidyalaya', 'school', 'university', 'vidyalaya', 'institute', 'academy'];

      const ayurvedicOnly = (response.data.shops || []).filter(shop => {
        const name = (shop.name || '').toLowerCase();
        // Reject anything that is clearly not a shop (hospital, college, etc.)
        if (EXCLUDED_TERMS.some(term => name.includes(term))) return false;
        // Accept if shop=herbalist would be the OSM tag (name may be generic)
        // or if name contains an Ayurvedic keyword
        return AYURVEDIC_TERMS.some(term => name.includes(term)) || name === 'ayurvedic shop';
      });

      // Sort by numeric distance value ("1.2 km away" → 1.2)
      const sorted = ayurvedicOnly.sort((a, b) =>
        parseFloat(a.distance) - parseFloat(b.distance)
      );
      setShops(sorted);
    } catch (err) {
      const msg = err.response?.data?.detail || 'Failed to fetch nearby shops. Please try again.';
      setError(msg);
      setShops([]);
    } finally {
      setLoading(false);
    }
  }, []);


  /* ── Detect geolocation then fetch ── */
  const detectLocation = useCallback(() => {
    setLocationStatus('detecting');
    setLoading(true);
    setShops([]);
    setError(null);
    setActiveShopIndex(null);

    if (!navigator.geolocation) {
      setLocationStatus('unavailable');
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        setUserLocation({ lat: latitude, lng: longitude });
        setLocationStatus('success');
        fetchShops(latitude, longitude, radius);
      },
      () => {
        setLocationStatus('denied');
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  }, [radius, fetchShops]);

  /* ── Auto-detect on mount ── */
  useEffect(() => {
    detectLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRadiusChange = (newRadius) => {
    setRadius(newRadius);
    if (userLocation) {
      fetchShops(userLocation.lat, userLocation.lng, newRadius);
    }
  };

  const handleMarkerClick = (index) => {
    setActiveShopIndex(index);
    cardRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const toggleCardFocus = (index) => {
    setActiveShopIndex(prev => (prev === index ? null : index));
  };

  /* ──────────────── RENDER ──────────────── */
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── PAGE HEADER ── */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

            {/* Title block */}
            <div>
              <div className="flex items-center gap-3 mb-1.5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-200 flex-shrink-0">
                  <Store className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                  Nearby Medical Shops
                </h1>
              </div>
              <p className="text-sm text-gray-500 pl-14">
                Discover Ayurvedic stores &amp; pharmacies close to your current location
              </p>
            </div>

            {/* Controls row */}
            <div className="flex items-center gap-3 flex-wrap pl-14 sm:pl-0">

              {/* Map toggle */}
              <button
                onClick={() => setShowMap(v => !v)}
                className={`flex items-center gap-2 px-4 py-2.5 border-2 text-sm font-semibold rounded-full transition-all ${showMap ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-200'}`}
              >
                <MapIcon className="w-4 h-4" />
                {showMap ? 'Hide Map' : 'Show Map'}
              </button>

              {/* Radius dropdown */}
              <div className="relative">
                <select
                  value={radius}
                  onChange={(e) => handleRadiusChange(Number(e.target.value))}
                  disabled={locationStatus !== 'success' || loading}
                  className="appearance-none pl-4 pr-9 py-2.5 bg-white border-2 border-gray-200 rounded-full text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed hover:border-emerald-300 transition-colors"
                >
                  {RADIUS_OPTIONS.map(r => (
                    <option key={r} value={r}>Radius: {r} km</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              {/* Refresh button */}
              <button
                onClick={detectLocation}
                disabled={locationStatus === 'detecting' || loading}
                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white text-sm font-bold rounded-full hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-emerald-200 active:scale-95"
              >
                <RefreshCw className={`w-4 h-4 ${loading && locationStatus !== 'denied' ? 'animate-spin' : ''}`} />
                {locationStatus === 'detecting' ? 'Detecting…' : 'Refresh'}
              </button>
            </div>
          </div>

          {/* Location status pill */}
          <div className="mt-4 pl-0">
            {locationStatus === 'detecting' && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full text-sm text-blue-700 font-medium">
                <Loader2 className="w-4 h-4 animate-spin" />
                Detecting your location…
              </div>
            )}
            {locationStatus === 'success' && userLocation && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-full text-sm text-emerald-700 font-semibold">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                Location active &nbsp;·&nbsp;
                <span className="font-mono text-xs text-emerald-600">
                  {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                </span>
              </div>
            )}
            {locationStatus === 'denied' && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-100 rounded-full text-sm text-red-700 font-medium">
                <WifiOff className="w-4 h-4" />
                Location access denied
              </div>
            )}
          </div>
        </div>

        {/* ── LOCATION DENIED FULL-PAGE STATE ── */}
        {locationStatus === 'denied' && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 rounded-3xl bg-red-50 border-2 border-red-100 flex items-center justify-center mb-6 shadow-inner">
              <MapPin className="w-12 h-12 text-red-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Location Access Required
            </h2>
            <p className="text-gray-500 max-w-md leading-relaxed mb-8">
              AyurPulse needs your location to find nearby Ayurvedic stores.
              Please <strong>enable location access</strong> in your browser settings, then try again.
            </p>
            <button
              onClick={detectLocation}
              className="flex items-center gap-2 px-7 py-3 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-200 active:scale-95"
            >
              <RefreshCw className="w-5 h-5" />
              Try Again
            </button>
          </div>
        )}

        {/* ── MAIN CONTENT (when location is not denied) ── */}
        {locationStatus !== 'denied' && locationStatus !== 'unavailable' && (
          <>
            {/* ── MAP SECTION ── */}
            {showMap && locationStatus === 'success' && (
              <div className="mb-8 rounded-[2rem] overflow-hidden border border-emerald-100 shadow-xl shadow-emerald-100/30 relative"
                   style={{ height: '380px' }}>
                {/* Map overlay label */}
                <div className="absolute top-4 left-4 z-[999] flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm border border-emerald-100 rounded-full shadow text-xs font-semibold text-emerald-700">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Map · {shops.length} shops
                </div>

                <React.Suspense fallback={
                  <div className="w-full h-full bg-emerald-50 flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
                  </div>
                }>
                  <MapComponent
                    shops={shops}
                    userLocation={userLocation}
                    activeShopIndex={activeShopIndex}
                    onMarkerClick={handleMarkerClick}
                  />
                </React.Suspense>
              </div>
            )}

            {/* ── RESULTS HEADER ── */}
            {!loading && shops.length > 0 && (
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-full shadow-sm shadow-emerald-200">
                    {shops.length} {shops.length === 1 ? 'Shop' : 'Shops'} Found
                  </span>
                  <span className="text-sm text-gray-500 hidden sm:block">
                    within <strong>{radius} km</strong> · sorted by nearest
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  Click a card to highlight on map
                </div>
              </div>
            )}

            {/* ── LOADING SKELETON ── */}
            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {[...Array(6)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            )}

            {/* ── SHOP CARDS GRID ── */}
            {!loading && shops.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {shops.map((shop, index) => (
                  <div
                    key={index}
                    ref={el => { cardRefs.current[index] = el; }}
                  >
                    <ShopCard
                      shop={shop}
                      index={index}
                      isActive={activeShopIndex === index}
                      onClick={() => toggleCardFocus(index)}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* ── EMPTY STATE ── */}
            {!loading && !error && shops.length === 0 && locationStatus === 'success' && (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-24 h-24 rounded-3xl bg-emerald-50 border-2 border-dashed border-emerald-200 flex items-center justify-center mb-6">
                  <Search className="w-12 h-12 text-emerald-300" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  No Shops Found Nearby
                </h2>
                <p className="text-gray-500 max-w-sm leading-relaxed mb-8">
                  No Ayurvedic shops found within <strong>{radius} km</strong>.
                  Try expanding your search radius.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {RADIUS_OPTIONS.filter(r => r > radius).slice(0, 3).map(r => (
                    <button
                      key={r}
                      onClick={() => handleRadiusChange(r)}
                      className="px-5 py-2.5 border-2 border-emerald-200 text-emerald-700 font-semibold rounded-full hover:bg-emerald-50 hover:border-emerald-400 transition-all"
                    >
                      Try {r} km
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ── API / FETCH ERROR ── */}
            {error && locationStatus === 'success' && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mb-5">
                  <AlertCircle className="w-10 h-10 text-red-400" />
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Something went wrong</h2>
                <p className="text-gray-500 max-w-md mb-7 text-sm leading-relaxed">{error}</p>
                <button
                  onClick={() => fetchShops(userLocation.lat, userLocation.lng, radius)}
                  className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-200 active:scale-95"
                >
                  Retry
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
