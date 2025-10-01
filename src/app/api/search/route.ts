import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get('location');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');

    const where: Prisma.ListingWhereInput = {
      available: true,
    };

    if (location) {
      where.location = {
        contains: location
      };
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    const listings = await prisma.listing.findMany({
      where,
      include: {
        owner: {
          select: {
            name: true,
            email: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    // Transform the data to match the expected format
    const transformedListings = listings.map(listing => ({
      id: listing.id,
      name: listing.name,
      location: listing.location,
      price: listing.price,
      rating: listing.rating || 0,
      amenities: JSON.parse(listing.amenities),
      ota: listing.otaName,
      available: listing.available,
      images: JSON.parse(listing.images),
      description: listing.description,
    }));

    return NextResponse.json({
      success: true,
      data: transformedListings,
      message: 'Search results from integrated OTAs'
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}