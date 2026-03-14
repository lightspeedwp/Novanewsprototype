import React, { useState } from 'react';
import { MapPin, Navigation, Search, Maximize2, Minimize2 } from 'lucide-react';

interface Location {
  lat: number;
  lng: number;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
}

interface MapProps {
  center: { lat: number; lng: number };
  zoom?: number;
  markers?: Location[];
  onMarkerClick?: (marker: Location) => void;
  height?: string;
  className?: string;
}

/**
 * Map - Interactive map component (placeholder for real maps API)
 */
export const Map = ({
  center,
  zoom = 13,
  markers = [],
  onMarkerClick,
  height = '400px',
  className = '',
}: MapProps) => {
  const [selectedMarker, setSelectedMarker] = useState<Location | null>(null);

  const handleMarkerClick = (marker: Location) => {
    setSelectedMarker(marker);
    onMarkerClick?.(marker);
  };

  return (
    <div className={`relative bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden ${className}`} style={{ height }}>
      {/* Map placeholder */}
      <div className="absolute inset-0 flex items-center justify-center text-gray-500 dark:text-gray-400">
        <div className="text-center">
          <MapPin size={48} className="mx-auto mb-2" />
          <p className="text-sm">Map View</p>
          <p className="text-xs mt-1">
            {center.lat.toFixed(6)}, {center.lng.toFixed(6)}
          </p>
          <p className="text-xs">Zoom: {zoom}</p>
        </div>
      </div>

      {/* Markers */}
      {markers.map((marker, index) => (
        <button
          key={index}
          onClick={() => handleMarkerClick(marker)}
          className="absolute transform -translate-x-1/2 -translate-y-full"
          style={{
            left: `${50 + (marker.lng - center.lng) * 100}%`,
            top: `${50 + (center.lat - marker.lat) * 100}%`,
          }}
        >
          <div className="relative">
            <MapPin
              size={32}
              className="text-[#D3000D] dark:text-[#D70025] fill-current drop-shadow-lg"
            />
            {marker.icon && (
              <div className="absolute top-1 left-1/2 -translate-x-1/2 text-white">
                {marker.icon}
              </div>
            )}
          </div>
        </button>
      ))}

      {/* Selected marker info */}
      {selectedMarker && (
        <div className="absolute bottom-4 left-4 right-4 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-4 shadow-lg">
          <h3 className="font-bold text-gray-900 dark:text-white mb-1">
            {selectedMarker.title}
          </h3>
          {selectedMarker.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {selectedMarker.description}
            </p>
          )}
          <button
            onClick={() => setSelectedMarker(null)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            ×
          </button>
        </div>
      )}

      {/* Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button className="w-10 h-10 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg flex items-center justify-center shadow-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          <Maximize2 size={18} />
        </button>
        <button className="w-10 h-10 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg flex items-center justify-center shadow-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          <Navigation size={18} />
        </button>
      </div>
    </div>
  );
};

/**
 * LocationCard - Location card with map preview (NovaNews)
 */
export const LocationCard = ({
  location,
  onClick,
}: {
  location: {
    name: string;
    address: string;
    city: string;
    lat: number;
    lng: number;
    image?: string;
  };
  onClick?: () => void;
}) => {
  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
    >
      {location.image ? (
        <div className="aspect-video relative overflow-hidden">
          <img
            src={location.image}
            alt={location.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="aspect-video bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
          <MapPin size={48} className="text-gray-400" />
        </div>
      )}

      <div className="p-4">
        <h3 className="font-bold text-gray-900 dark:text-white mb-2">
          {location.name}
        </h3>
        <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
          <MapPin size={16} className="flex-shrink-0 mt-0.5" />
          <div>
            <p>{location.address}</p>
            <p>{location.city}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * LocationList - List of locations with map
 */
export const LocationList = ({
  locations,
  onLocationSelect,
}: {
  locations: Array<{
    id: string;
    name: string;
    address: string;
    lat: number;
    lng: number;
  }>;
  onLocationSelect?: (locationId: string) => void;
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    onLocationSelect?.(id);
  };

  const selectedLocation = locations.find((loc) => loc.id === selectedId);
  const mapCenter = selectedLocation
    ? { lat: selectedLocation.lat, lng: selectedLocation.lng }
    : locations[0]
    ? { lat: locations[0].lat, lng: locations[0].lng }
    : { lat: -26.2041, lng: 28.0473 }; // Johannesburg

  const markers = locations.map((loc) => ({
    lat: loc.lat,
    lng: loc.lng,
    title: loc.name,
    description: loc.address,
  }));

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* List */}
      <div className="space-y-2">
        {locations.map((location) => {
          const isSelected = location.id === selectedId;

          return (
            <button
              key={location.id}
              onClick={() => handleSelect(location.id)}
              className={`w-full p-4 rounded-lg border text-left transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white border-transparent'
                  : 'bg-white dark:bg-card border-gray-200 dark:border-border hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <h3 className="font-bold mb-1">{location.name}</h3>
              <p className={`text-sm ${isSelected ? 'text-white/90' : 'text-gray-600 dark:text-gray-400'}`}>
                {location.address}
              </p>
            </button>
          );
        })}
      </div>

      {/* Map */}
      <div className="sticky top-4">
        <Map center={mapCenter} markers={markers} height="500px" />
      </div>
    </div>
  );
};

/**
 * DirectionsCard - Directions with map
 */
export const DirectionsCard = ({
  from,
  to,
  distance,
  duration,
}: {
  from: string;
  to: string;
  distance: string;
  duration: string;
}) => {
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg overflow-hidden">
      <div className="aspect-video bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
        <div className="text-center">
          <Navigation size={48} className="mx-auto mb-2 text-gray-400" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Directions</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div>
          <div className="flex items-start gap-3">
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className="w-3 h-3 border-2 border-[#D3000D] dark:border-[#D70025] rounded-full bg-white dark:bg-card" />
              <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-600" />
              <MapPin size={16} className="text-[#D3000D] dark:text-[#D70025]" />
            </div>
            <div className="flex-1 pt-0.5">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">From</p>
              <p className="font-medium text-gray-900 dark:text-white">{from}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 mb-2">To</p>
              <p className="font-medium text-gray-900 dark:text-white">{to}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-border">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Distance</p>
            <p className="font-bold text-gray-900 dark:text-white">{distance}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Duration</p>
            <p className="font-bold text-gray-900 dark:text-white">{duration}</p>
          </div>
        </div>

        <button className="w-full px-4 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium">
          Get Directions
        </button>
      </div>
    </div>
  );
};

/**
 * NearbyLocations - Nearby locations list (NovaNews)
 */
export const NearbyLocations = ({
  locations,
  userLocation,
}: {
  locations: Array<{
    id: string;
    name: string;
    category: string;
    address: string;
    distance: string;
    lat: number;
    lng: number;
  }>;
  userLocation?: { lat: number; lng: number };
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Nearby Locations
        </h3>
        {userLocation && (
          <button className="text-sm text-[#D3000D] dark:text-[#D70025] hover:underline font-medium">
            Update location
          </button>
        )}
      </div>

      {locations.map((location) => (
        <div
          key={location.id}
          className="flex items-center gap-4 p-4 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
            <MapPin size={24} className="text-[#D3000D] dark:text-[#D70025]" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-bold text-gray-900 dark:text-white truncate">
                {location.name}
              </h4>
              <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-xs font-medium text-gray-600 dark:text-gray-400 rounded flex-shrink-0">
                {location.category}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
              {location.address}
            </p>
          </div>

          <div className="text-right flex-shrink-0">
            <p className="text-sm font-bold text-[#D3000D] dark:text-[#D70025]">
              {location.distance}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">away</p>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * MapSearch - Map with search
 */
export const MapSearch = ({
  onSearch,
}: {
  onSearch: (query: string) => void;
}) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <div className="relative">
      <Map
        center={{ lat: -26.2041, lng: 28.0473 }}
        height="500px"
        className="rounded-lg"
      />

      {/* Search overlay */}
      <div className="absolute top-4 left-4 right-4">
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a location..."
            className="w-full px-4 py-3 pl-12 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025]"
          />
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </form>
      </div>
    </div>
  );
};
