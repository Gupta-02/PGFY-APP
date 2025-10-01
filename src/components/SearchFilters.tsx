'use client';

import { useState } from 'react';
import { MagnifyingGlassIcon, AdjustmentsHorizontalIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface SearchFiltersProps {
  searchLocation: string;
  setSearchLocation: (location: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  onSearch: () => void;
  loading: boolean;
}

export default function SearchFilters({
  searchLocation,
  setSearchLocation,
  priceRange,
  setPriceRange,
  onSearch,
  loading
}: SearchFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const popularCities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Pune', 'Hyderabad'];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Main Search Bar */}
      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Location Input */}
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              placeholder="Where do you want to stay?"
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-0 text-lg placeholder-gray-400 transition-colors"
            />
          </div>

          {/* Search Button */}
          <button
            onClick={onSearch}
            disabled={loading}
            className="px-8 py-4 bg-black text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-400 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <MagnifyingGlassIcon className="w-5 h-5" />
                Search
              </>
            )}
          </button>
        </div>

        {/* Popular Cities */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-sm text-gray-500 mr-2">Popular:</span>
          {popularCities.map((city) => (
            <button
              key={city}
              onClick={() => setSearchLocation(city)}
              className="px-3 py-1 bg-gray-100 hover:bg-indigo-100 text-gray-700 hover:text-indigo-700 rounded-full text-sm transition-colors"
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Filters Toggle */}
      <div className="border-t border-gray-100">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <AdjustmentsHorizontalIcon className="w-5 h-5 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Advanced Filters</span>
          </div>
          <div className={`transform transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`}>
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>
      </div>

      {/* Advanced Filters Panel */}
      <div className={`overflow-hidden transition-all duration-300 ${showAdvanced ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Price Range */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Price Range (₹/month)</label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Minimum Price</label>
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    placeholder="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-0"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Maximum Price</label>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    placeholder="50000"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-0"
                  />
                </div>
              </div>
            </div>

            {/* Quick Price Ranges */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Quick Select</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Under ₹5K', range: [0, 5000] },
                  { label: '₹5K - ₹10K', range: [5000, 10000] },
                  { label: '₹10K - ₹15K', range: [10000, 15000] },
                  { label: '₹15K+', range: [15000, 50000] },
                ].map((option) => (
                  <button
                    key={option.label}
                    onClick={() => setPriceRange(option.range as [number, number])}
                    className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => {
                setSearchLocation('');
                setPriceRange([0, 20000]);
              }}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-black transition-colors"
            >
              <XMarkIcon className="w-4 h-4" />
              Clear Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}