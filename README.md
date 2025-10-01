# PGfy - Unified PG Booking Engine

PGfy is a comprehensive booking engine that integrates APIs from multiple Online Travel Agencies (OTAs) including Booking.com, Agoda, MakeMyTrip, and Yatra into a single platform. This solution addresses the fragmentation in the PG accommodation sector by providing unified availability, pricing, and booking processes for both PG owners and tenants.

## Features

### For PG Owners
- **Unified Dashboard**: Manage listings across multiple OTAs from one interface
- **Real-time Sync**: Automatically sync availability and pricing with integrated OTAs
- **Analytics**: Track bookings, revenue, and occupancy rates
- **Bulk Operations**: Update multiple listings simultaneously

### For Tenants
- **Unified Search**: Search across all integrated OTAs simultaneously
- **Price Comparison**: Compare prices and availability in real-time
- **Seamless Booking**: Book directly through PGfy with instant confirmation
- **Consistent Experience**: Single interface for all PG accommodation needs

### Technical Features
- **API Integration**: RESTful APIs for OTA integration
- **Real-time Data**: Live availability and pricing updates
- **Scalable Architecture**: Built with Next.js for performance and scalability
- **Type Safety**: Full TypeScript implementation

## Technology Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Styling**: Tailwind CSS
- **Development**: ESLint, TypeScript

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pgfy-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── book/          # Booking API endpoint
│   │   ├── search/        # Unified search API
│   │   └── ota/[ota]/     # OTA-specific API endpoints
│   ├── owner/             # PG Owner dashboard
│   ├── tenant/            # Tenant search interface
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
└── lib/                   # Utility functions
```

## API Endpoints

### Search Listings
```
GET /api/search?location=mumbai&minPrice=5000&maxPrice=10000
```

### Book Accommodation
```
POST /api/book
Content-Type: application/json

{
  "listingId": "123",
  "ota": "booking.com",
  "userDetails": {...},
  "checkInDate": "2024-01-15",
  "duration": 6
}
```

### OTA Availability
```
GET /api/ota/booking.com?location=mumbai&checkIn=2024-01-15&checkOut=2024-07-15
```

## Supported OTAs

- Booking.com
- Agoda
- MakeMyTrip
- Yatra

## Development

### Adding New OTA Integration

1. Add OTA name to `supportedOTAs` array in `/api/ota/[ota]/route.ts`
2. Implement API integration logic in the route handler
3. Update mock data or implement real API calls
4. Test the integration

### Running Tests

```bash
npm run test
```

### Building for Production

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact the development team.
