import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@pgfy.com' },
    update: {},
    create: {
      email: 'admin@pgfy.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create sample owners
  const owner1Password = await bcrypt.hash('owner123', 12);
  const owner1 = await prisma.user.upsert({
    where: { email: 'owner1@pgfy.com' },
    update: {},
    create: {
      email: 'owner1@pgfy.com',
      name: 'Rajesh Kumar',
      password: owner1Password,
      role: 'OWNER',
      phone: '+91-9876543210',
    },
  });

  const owner2Password = await bcrypt.hash('owner123', 12);
  const owner2 = await prisma.user.upsert({
    where: { email: 'owner2@pgfy.com' },
    update: {},
    create: {
      email: 'owner2@pgfy.com',
      name: 'Priya Sharma',
      password: owner2Password,
      role: 'OWNER',
      phone: '+91-9876543211',
    },
  });

  // Create sample tenants
  const tenant1Password = await bcrypt.hash('tenant123', 12);
  const tenant1 = await prisma.user.upsert({
    where: { email: 'tenant1@pgfy.com' },
    update: {},
    create: {
      email: 'tenant1@pgfy.com',
      name: 'Amit Singh',
      password: tenant1Password,
      role: 'TENANT',
      phone: '+91-9876543212',
    },
  });

  // Create sample listings
  const listings = [
    {
      name: 'Downtown PG Premium',
      description: 'Modern PG with all amenities in the heart of the city',
      location: 'Mumbai Central',
      address: '123 MG Road, Mumbai Central, Maharashtra 400008',
      price: 8500,
      rating: 4.5,
      amenities: JSON.stringify(['WiFi', 'AC', 'Laundry', 'Food', 'Gym']),
      images: JSON.stringify(['/pg1.jpg', '/pg1-2.jpg']),
      otaId: 'BKC123',
      otaName: 'Booking.com',
      ownerId: owner1.id,
    },
    {
      name: 'City Center Comfort PG',
      description: 'Comfortable and affordable PG near business district',
      location: 'Delhi Connaught Place',
      address: '456 Connaught Place, New Delhi 110001',
      price: 7500,
      rating: 4.2,
      amenities: JSON.stringify(['WiFi', 'AC', 'Laundry', 'Parking']),
      images: JSON.stringify(['/pg2.jpg']),
      otaId: 'DLC456',
      otaName: 'Agoda',
      ownerId: owner1.id,
    },
    {
      name: 'Tech Hub Modern PG',
      description: 'Premium PG for tech professionals with high-speed internet',
      location: 'Bangalore Koramangala',
      address: '789 1st Main Road, Koramangala, Bangalore 560034',
      price: 9500,
      rating: 4.7,
      amenities: JSON.stringify(['WiFi', 'AC', 'Gym', 'Swimming Pool', 'Laundry']),
      images: JSON.stringify(['/pg3.jpg', '/pg3-2.jpg', '/pg3-3.jpg']),
      otaId: 'BLR789',
      otaName: 'MakeMyTrip',
      ownerId: owner2.id,
    },
    {
      name: 'Business District PG',
      description: 'Professional PG for working professionals',
      location: 'Pune FC Road',
      address: '321 FC Road, Pune, Maharashtra 411004',
      price: 7000,
      rating: 4.0,
      amenities: JSON.stringify(['WiFi', 'AC', 'Laundry']),
      images: JSON.stringify(['/pg4.jpg']),
      otaId: 'PUN321',
      otaName: 'Yatra',
      ownerId: owner2.id,
    },
    {
      name: 'Student Friendly PG',
      description: 'Affordable PG perfect for students',
      location: 'Chennai T. Nagar',
      address: '654 T. Nagar, Chennai, Tamil Nadu 600017',
      price: 6000,
      rating: 3.8,
      amenities: JSON.stringify(['WiFi', 'Laundry', 'Food']),
      images: JSON.stringify(['/pg5.jpg']),
      otaId: 'CHN654',
      otaName: 'Booking.com',
      ownerId: owner1.id,
    },
  ];

  for (const listing of listings) {
    const existingListing = await prisma.listing.findFirst({
      where: { otaId: listing.otaId },
    });

    if (existingListing) {
      await prisma.listing.update({
        where: { id: existingListing.id },
        data: listing,
      });
    } else {
      await prisma.listing.create({
        data: listing,
      });
    }
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });