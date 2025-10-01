'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import BookingModal from '@/components/BookingModal';
import PGCard from '@/components/PGCard';
import PGCardSkeleton from '@/components/PGCardSkeleton';
import SearchFilters from '@/components/SearchFilters';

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

export default function TenantSearch() {
  const [searchLocation, setSearchLocation] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [listings, setListings] = useState<PGListing[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedListing, setSelectedListing] = useState<PGListing | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        location: searchLocation,
        minPrice: priceRange[0].toString(),
        maxPrice: priceRange[1].toString()
      });
      const response = await fetch(`/api/search?${params}`);
      const data = await response.json();
      if (data.success) {
        setListings(data.data);
      }
    } catch (error) {
      console.error('Error fetching listings:', error);
    }
    setLoading(false);
  }, [searchLocation, priceRange]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]); // Now fetchListings is properly memoized

  const handleSearch = () => {
    fetchListings();
  };

  const handleBookNow = (listing: PGListing) => {
    setSelectedListing(listing);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Find Your Perfect PG
                </h1>
                <p className="text-sm text-gray-600">Discover amazing places to stay</p>
              </div>
            </div>
            <Link
              href="/"
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Hero Stats */}
          <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'PGs Available', value: '2,500+', icon: '🏠' },
              { label: 'Happy Tenants', value: '15,000+', icon: '😊' },
              { label: 'Cities Covered', value: '50+', icon: '🌆' },
              { label: 'Verified Owners', value: '1,200+', icon: '✅' },
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-lg p-4 text-center shadow-sm border border-gray-200">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-lg font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-xs text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Search Filters */}
          <div className="mb-8">
            <SearchFilters
              searchLocation={searchLocation}
              setSearchLocation={setSearchLocation}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              onSearch={handleSearch}
              loading={loading}
            />
          </div>

          {/* Listings */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, index) => (
                <PGCardSkeleton key={index} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {listings.map((listing) => (
                <PGCard
                  key={listing.id}
                  listing={listing}
                  onBookNow={handleBookNow}
                />
              ))}
            </div>
          )}

          {!loading && listings.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No PG listings found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search criteria or explore different locations.</p>
              <button
                onClick={() => {
                  setSearchLocation('');
                  setPriceRange([0, 20000]);
                  handleSearch();
                }}
                className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>

      {selectedListing && (
        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => {
            setIsBookingModalOpen(false);
            setSelectedListing(null);
          }}
          listing={selectedListing}
        />
      )}
    </div>
  );
}