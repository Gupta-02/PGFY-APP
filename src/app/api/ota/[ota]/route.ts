import { NextRequest, NextResponse } from 'next/server';

const supportedOTAs = ['booking.com', 'agoda', 'makemytrip', 'yatra'];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ ota: string }> }
) {
  const { ota } = await params;

  if (!supportedOTAs.includes(ota.toLowerCase())) {
    return NextResponse.json(
      { success: false, message: 'Unsupported OTA' },
      { status: 400 }
    );
  }

  const { searchParams } = new URL(request.url);
  const location = searchParams.get('location');
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');

  // In a real implementation, this would make actual API calls to the OTA
  // For now, return mock data

  const mockAvailability = {
    'booking.com': [
      { id: 'B1', name: 'Premium PG Downtown', price: 8500, available: true },
      { id: 'B2', name: 'Budget PG Central', price: 6500, available: false }
    ],
    'agoda': [
      { id: 'A1', name: 'Modern PG City', price: 7800, available: true },
      { id: 'A2', name: 'Cozy PG Area', price: 7200, available: true }
    ],
    'makemytrip': [
      { id: 'M1', name: 'Luxury PG Hub', price: 9500, available: true },
      { id: 'M2', name: 'Standard PG Zone', price: 6800, available: false }
    ],
    'yatra': [
      { id: 'Y1', name: 'Comfort PG District', price: 7500, available: true },
      { id: 'Y2', name: 'Basic PG Street', price: 6000, available: true }
    ]
  };

  const otaData = mockAvailability[ota.toLowerCase() as keyof typeof mockAvailability] || [];

  return NextResponse.json({
    success: true,
    data: {
      ota: ota.toLowerCase(),
      location,
      checkIn,
      checkOut,
      listings: otaData
    },
    message: `Availability data from ${ota}`
  });
}