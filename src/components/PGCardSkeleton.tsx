'use client';

export default function PGCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 animate-pulse">
      {/* Image Section Skeleton */}
      <div className="h-56 bg-gradient-to-br from-gray-200 to-gray-300"></div>

      {/* Content Section Skeleton */}
      <div className="p-6">
        {/* Header Skeleton */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="h-6 bg-gray-200 rounded-lg mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>

        {/* Rating Skeleton */}
        <div className="flex items-center mb-4">
          <div className="h-4 bg-gray-200 rounded w-16"></div>
          <div className="mx-2 h-1 w-1 bg-gray-200 rounded-full"></div>
          <div className="h-4 bg-gray-200 rounded w-12"></div>
        </div>

        {/* Amenities Skeleton */}
        <div className="mb-4">
          <div className="flex gap-2">
            <div className="h-6 bg-gray-200 rounded-full w-16"></div>
            <div className="h-6 bg-gray-200 rounded-full w-14"></div>
            <div className="h-6 bg-gray-200 rounded-full w-18"></div>
          </div>
        </div>

        {/* Button Skeleton */}
        <div className="h-12 bg-gray-200 rounded-xl"></div>
      </div>
    </div>
  );
}