import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = process.env.DB_NAME || 'cofynd_db';

let cachedClient = null;
let cachedDb = null;

async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = await MongoClient.connect(MONGO_URL);
  const db = client.db(DB_NAME);

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}

// Dummy data for cities
const CITIES = [
  {
    id: 'delhi',
    name: 'Delhi',
    slug: 'delhi',
    image: 'https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450',
    spacesCount: 150
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    slug: 'mumbai',
    image: 'https://images.unsplash.com/photo-1626187853752-898f59dc180e',
    spacesCount: 200
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    slug: 'bangalore',
    image: 'https://images.unsplash.com/photo-1626187890723-04ce3dbdc42a',
    spacesCount: 180
  },
  {
    id: 'gurgaon',
    name: 'Gurgaon',
    slug: 'gurgaon',
    image: 'https://images.unsplash.com/photo-1505409859467-3a796fd5798e',
    spacesCount: 120
  },
  {
    id: 'pune',
    name: 'Pune',
    slug: 'pune',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
    spacesCount: 90
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    slug: 'hyderabad',
    image: 'https://images.unsplash.com/photo-1497215842964-222b430dc094',
    spacesCount: 110
  }
];

// Dummy data for spaces
const DUMMY_SPACES = [
  {
    id: '1',
    name: 'WeWork Galaxy',
    slug: 'wework-galaxy',
    city: 'delhi',
    cityName: 'Delhi',
    location: 'Connaught Place',
    address: '43-44, Regal Building, Connaught Place, New Delhi - 110001',
    price: 8999,
    priceType: 'month',
    type: 'coworking',
    images: [
      'https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450',
      'https://images.unsplash.com/photo-1497215842964-222b430dc094',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d'
    ],
    amenities: ['High-Speed WiFi', 'Meeting Rooms', 'Cafeteria', 'Parking', 'Air Conditioning', '24/7 Access'],
    description: 'Premium coworking space in the heart of Delhi with modern amenities and vibrant community.',
    rating: 4.5,
    reviews: 127,
    latitude: 28.6304,
    longitude: 77.2177
  },
  {
    id: '2',
    name: 'Regus Business Center',
    slug: 'regus-business-center',
    city: 'mumbai',
    cityName: 'Mumbai',
    location: 'Bandra Kurla Complex',
    address: 'Level 5, Lotus Business Park, BKC, Mumbai - 400051',
    price: 12000,
    priceType: 'month',
    type: 'private-office',
    images: [
      'https://images.unsplash.com/photo-1626187853752-898f59dc180e',
      'https://images.unsplash.com/photo-1631193816258-28b44b21e78b',
      'https://images.pexels.com/photos/6779716/pexels-photo-6779716.jpeg'
    ],
    amenities: ['Dedicated Desk', 'Conference Rooms', 'Printer/Scanner', 'Kitchen', 'Parking', 'Reception Services'],
    description: 'Professional workspace with stunning city views and premium facilities in Mumbai\'s business district.',
    rating: 4.7,
    reviews: 203,
    latitude: 19.0596,
    longitude: 72.8656
  },
  {
    id: '3',
    name: '91Springboard Koramangala',
    slug: '91springboard-koramangala',
    city: 'bangalore',
    cityName: 'Bangalore',
    location: 'Koramangala',
    address: 'Jyothi Imperial, 4th Block, Koramangala, Bangalore - 560034',
    price: 7500,
    priceType: 'month',
    type: 'coworking',
    images: [
      'https://images.unsplash.com/photo-1626187890723-04ce3dbdc42a',
      'https://images.unsplash.com/photo-1623679799651-ad774745c6fa',
      'https://images.pexels.com/photos/5428723/pexels-photo-5428723.jpeg'
    ],
    amenities: ['High-Speed Internet', 'Gaming Zone', 'Library', 'Event Space', 'Parking', 'Cafeteria'],
    description: 'Startup-friendly coworking hub with vibrant community and regular networking events.',
    rating: 4.6,
    reviews: 189,
    latitude: 12.9352,
    longitude: 77.6245
  },
  {
    id: '4',
    name: 'IndiQube Executive',
    slug: 'indiqube-executive',
    city: 'gurgaon',
    cityName: 'Gurgaon',
    location: 'Cyber City',
    address: 'Tower B, DLF Cyber City, Gurgaon - 122002',
    price: 10500,
    priceType: 'month',
    type: 'private-office',
    images: [
      'https://images.unsplash.com/photo-1505409859467-3a796fd5798e',
      'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg',
      'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg'
    ],
    amenities: ['Private Cabins', 'Video Conferencing', 'Lounge Area', 'Printer Access', 'Tea/Coffee', 'Security'],
    description: 'Executive suites with world-class infrastructure in Gurgaon\'s prime business location.',
    rating: 4.4,
    reviews: 156,
    latitude: 28.4948,
    longitude: 77.0832
  },
  {
    id: '5',
    name: 'The Office Pass',
    slug: 'the-office-pass',
    city: 'pune',
    cityName: 'Pune',
    location: 'Hinjewadi',
    address: 'Phase 1, Rajiv Gandhi Infotech Park, Hinjewadi, Pune - 411057',
    price: 6500,
    priceType: 'month',
    type: 'coworking',
    images: [
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
      'https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450',
      'https://images.unsplash.com/photo-1497215842964-222b430dc094'
    ],
    amenities: ['Flexi Desks', 'Meeting Pods', 'Gaming Zone', 'Wellness Room', 'Parking', 'Cafeteria'],
    description: 'Modern coworking space with flexible plans and excellent amenities in Pune\'s IT hub.',
    rating: 4.3,
    reviews: 98,
    latitude: 18.5917,
    longitude: 73.7380
  },
  {
    id: '6',
    name: 'CoWrks Premium',
    slug: 'cowrks-premium',
    city: 'hyderabad',
    cityName: 'Hyderabad',
    location: 'Hitec City',
    address: 'Raheja Mindspace, Madhapur, Hyderabad - 500081',
    price: 8000,
    priceType: 'month',
    type: 'coworking',
    images: [
      'https://images.unsplash.com/photo-1631193816258-28b44b21e78b',
      'https://images.unsplash.com/photo-1626187853752-898f59dc180e',
      'https://images.pexels.com/photos/6779716/pexels-photo-6779716.jpeg'
    ],
    amenities: ['Hot Desks', 'Phone Booths', 'Event Space', 'Gym Access', 'Parking', 'Snack Bar'],
    description: 'Collaborative workspace with modern design and premium amenities in Hyderabad\'s tech corridor.',
    rating: 4.5,
    reviews: 145,
    latitude: 17.4486,
    longitude: 78.3908
  }
];

// Create more spaces for each city
function generateMoreSpaces() {
  const allSpaces = [...DUMMY_SPACES];
  const spaceNames = ['Innov8', 'Smartworks', 'myHQ', 'WorkWise', 'BizNest', 'FlexiSpace', 'Urban Vault', 'CoCreate'];
  const locations = {
    delhi: ['Saket', 'Nehru Place', 'Pitampura', 'Dwarka'],
    mumbai: ['Andheri', 'Powai', 'Lower Parel', 'Goregaon'],
    bangalore: ['Whitefield', 'Indiranagar', 'HSR Layout', 'Marathahalli'],
    gurgaon: ['MG Road', 'Sohna Road', 'Golf Course Road', 'Udyog Vihar'],
    pune: ['Kharadi', 'Viman Nagar', 'Baner', 'Wakad'],
    hyderabad: ['Gachibowli', 'Banjara Hills', 'Kondapur', 'Kukatpally']
  };

  let idCounter = 7;
  CITIES.forEach(city => {
    for (let i = 0; i < 8; i++) {
      const randomName = spaceNames[Math.floor(Math.random() * spaceNames.length)];
      const randomLocation = locations[city.slug][Math.floor(Math.random() * locations[city.slug].length)];
      const randomPrice = Math.floor(Math.random() * (15000 - 5000) + 5000);
      const randomType = Math.random() > 0.5 ? 'coworking' : 'private-office';
      const randomImages = [
        DUMMY_SPACES[Math.floor(Math.random() * DUMMY_SPACES.length)].images[0],
        DUMMY_SPACES[Math.floor(Math.random() * DUMMY_SPACES.length)].images[1],
        DUMMY_SPACES[Math.floor(Math.random() * DUMMY_SPACES.length)].images[2]
      ];

      allSpaces.push({
        id: String(idCounter++),
        name: `${randomName} ${randomLocation}`,
        slug: `${randomName.toLowerCase()}-${randomLocation.toLowerCase().replace(' ', '-')}`,
        city: city.slug,
        cityName: city.name,
        location: randomLocation,
        address: `${randomLocation}, ${city.name}`,
        price: randomPrice,
        priceType: 'month',
        type: randomType,
        images: randomImages,
        amenities: ['WiFi', 'Meeting Rooms', 'Cafeteria', 'Parking', 'Air Conditioning'],
        description: `Professional workspace in ${randomLocation} with modern facilities and great connectivity.`,
        rating: (Math.random() * (5 - 4) + 4).toFixed(1),
        reviews: Math.floor(Math.random() * 200),
        latitude: DUMMY_SPACES.find(s => s.city === city.slug)?.latitude || 0,
        longitude: DUMMY_SPACES.find(s => s.city === city.slug)?.longitude || 0
      });
    }
  });

  return allSpaces;
}

const ALL_SPACES = generateMoreSpaces();

export async function GET(request, { params }) {
  const { searchParams } = new URL(request.url);
  const pathSegments = params?.path || [];
  const path = pathSegments.join('/');

  try {
    // GET /api/cities
    if (path === 'cities') {
      return NextResponse.json({ success: true, cities: CITIES });
    }

    // GET /api/spaces
    if (path === 'spaces') {
      const city = searchParams.get('city');
      const type = searchParams.get('type');
      const minPrice = parseInt(searchParams.get('minPrice') || '0');
      const maxPrice = parseInt(searchParams.get('maxPrice') || '999999');
      const amenities = searchParams.get('amenities')?.split(',').filter(Boolean) || [];
      const page = parseInt(searchParams.get('page') || '1');
      const limit = parseInt(searchParams.get('limit') || '12');

      let filteredSpaces = [...ALL_SPACES];

      if (city) {
        filteredSpaces = filteredSpaces.filter(s => s.city === city);
      }

      if (type && type !== 'all') {
        filteredSpaces = filteredSpaces.filter(s => s.type === type);
      }

      filteredSpaces = filteredSpaces.filter(s => s.price >= minPrice && s.price <= maxPrice);

      if (amenities.length > 0) {
        filteredSpaces = filteredSpaces.filter(s =>
          amenities.every(a => s.amenities.includes(a))
        );
      }

      const total = filteredSpaces.length;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedSpaces = filteredSpaces.slice(startIndex, endIndex);

      return NextResponse.json({
        success: true,
        spaces: paginatedSpaces,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      });
    }

    // GET /api/spaces/[slug]
    if (path.startsWith('spaces/')) {
      const slug = path.split('/')[1];
      const space = ALL_SPACES.find(s => s.slug === slug);

      if (!space) {
        return NextResponse.json({ success: false, error: 'Space not found' }, { status: 404 });
      }

      return NextResponse.json({ success: true, space });
    }

    // GET /api/featured-spaces
    if (path === 'featured-spaces') {
      const featured = ALL_SPACES.slice(0, 6);
      return NextResponse.json({ success: true, spaces: featured });
    }

    return NextResponse.json({ success: false, error: 'Route not found' }, { status: 404 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  const pathSegments = params?.path || [];
  const path = pathSegments.join('/');

  try {
    const { db } = await connectToDatabase();

    // POST /api/enquiries
    if (path === 'enquiries') {
      const body = await request.json();
      const { name, email, phone, spaceId, spaceName, message, city } = body;

      if (!name || !email || !phone) {
        return NextResponse.json(
          { success: false, error: 'Name, email, and phone are required' },
          { status: 400 }
        );
      }

      const enquiry = {
        id: uuidv4(),
        name,
        email,
        phone,
        spaceId: spaceId || null,
        spaceName: spaceName || null,
        message: message || '',
        city: city || null,
        createdAt: new Date().toISOString(),
        status: 'new'
      };

      await db.collection('enquiries').insertOne(enquiry);

      return NextResponse.json({
        success: true,
        message: 'Enquiry submitted successfully',
        enquiry
      });
    }

    return NextResponse.json({ success: false, error: 'Route not found' }, { status: 404 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}