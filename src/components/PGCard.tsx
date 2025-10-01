'use client';

import { useState } from 'react';
import { HeartIcon, MapPinIcon, StarIcon, WifiIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';

interface PGListing {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  amenities: string[];
  ota: string;
  available: boolean;
  images: string[];
  description?: string;
}

interface PGCardProps {
  listing: PGListing;
  onBookNow: (listing: PGListing) => void;
}

const amenityIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'WiFi': WifiIcon,
  'Food': ShieldCheckIcon, // Using ShieldCheckIcon as fallback
  'Parking': ShieldCheckIcon, // Using ShieldCheckIcon as fallback
  'Security': ShieldCheckIcon,
};

export default function PGCard({ listing, onBookNow }: PGCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const getAmenityIcon = (amenity: string) => {
    const IconComponent = amenityIcons[amenity] || ShieldCheckIcon;
    return <IconComponent className="w-4 h-4" />;
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200 hover:border-gray-300 transform hover:-translate-y-1">
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="w-12 h-12 mx-auto mb-2 bg-gray-200 rounded-full flex items-center justify-center">
              <MapPinIcon className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium">PG Image</p>
          </div>
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white transition-all duration-200 group/fav shadow-sm"
        >
          {isFavorite ? (
            <HeartIconSolid className="w-4 h-4 text-red-500 group-hover/fav:scale-110 transition-transform" />
          ) : (
            <HeartIcon className="w-4 h-4 text-gray-600 group-hover/fav:scale-110 transition-transform" />
          )}
        </button>

        {/* Availability Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded text-xs font-semibold ${
            listing.available
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {listing.available ? 'Available' : 'Occupied'}
          </span>
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-3 left-3">
          <div className="bg-white/90 rounded px-2 py-1 shadow-sm">
            <p className="text-sm font-bold text-gray-900">₹{listing.price}</p>
            <p className="text-xs text-gray-600">per month</p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-black transition-colors line-clamp-1">
              {listing.name}
            </h3>
            <div className="flex items-center mt-1">
              <MapPinIcon className="w-4 h-4 text-gray-400 mr-1" />
              <p className="text-sm text-gray-600">{listing.location}</p>
            </div>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm font-semibold text-gray-900">{listing.rating}</span>
          </div>
          <span className="mx-2 text-gray-300">•</span>
          <span className="text-sm text-gray-500">via {listing.ota}</span>
        </div>

        {/* Amenities */}
        <div className="mb-3">
          <div className="flex flex-wrap gap-1">
            {listing.amenities.slice(0, 3).map((amenity) => (
              <div
                key={amenity}
                className="flex items-center gap-1 bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium"
              >
                {getAmenityIcon(amenity)}
                <span>{amenity}</span>
              </div>
            ))}
            {listing.amenities.length > 3 && (
              <div className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                +{listing.amenities.length - 3} more
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onBookNow(listing)}
          disabled={!listing.available}
          className="w-full bg-black text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {listing.available ? 'Book Now' : 'Not Available'}
        </button>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
}