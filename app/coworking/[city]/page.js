'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Building2, MapPin, Star, Filter, X, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export default function CityListingPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const city = params.city;

  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [spaceType, setSpaceType] = useState('all');
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });

  const amenitiesList = [
    'High-Speed WiFi',
    'Meeting Rooms',
    'Cafeteria',
    'Parking',
    'Air Conditioning',
    '24/7 Access'
  ];

  useEffect(() => {
    fetchSpaces();
  }, [city, spaceType, priceRange, selectedAmenities, pagination.page]);

  const fetchSpaces = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('city', city);
      params.set('type', spaceType);
      params.set('minPrice', priceRange[0].toString());
      params.set('maxPrice', priceRange[1].toString());
      if (selectedAmenities.length > 0) {
        params.set('amenities', selectedAmenities.join(','));
      }
      params.set('page', pagination.page.toString());

      const response = await fetch(`/api/spaces?${params.toString()}`);
      const data = await response.json();

      if (data.success) {
        setSpaces(data.spaces);
        setPagination(data.pagination);
      }
    } catch (error) {
      console.error('Error fetching spaces:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAmenityToggle = (amenity) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-4">Space Type</h3>
        <Select value={spaceType} onValueChange={setSpaceType}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="coworking">Coworking</SelectItem>
            <SelectItem value="private-office">Private Office</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="font-semibold mb-4">
          Price Range: ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
        </h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={0}
          max={20000}
          step={1000}
          className="mb-2"
        />
      </div>

      <div>
        <h3 className="font-semibold mb-4">Amenities</h3>
        <div className="space-y-2">
          {amenitiesList.map(amenity => (
            <div key={amenity} className="flex items-center space-x-2">
              <Checkbox
                id={amenity}
                checked={selectedAmenities.includes(amenity)}
                onCheckedChange={() => handleAmenityToggle(amenity)}
              />
              <Label htmlFor={amenity} className="text-sm cursor-pointer">
                {amenity}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setPriceRange([0, 20000]);
          setSpaceType('all');
          setSelectedAmenities([]);
        }}
      >
        Clear Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-[#1E88E5]" />
              <span className="text-2xl font-bold text-[#1E88E5]">FlexOffice</span>
            </Link>
            <Button onClick={() => router.push('/')} variant="ghost">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#1E88E5] to-[#1976D2] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2 capitalize">
            Coworking Spaces in {city}
          </h1>
          <p className="text-lg opacity-90">
            {spaces.length} spaces available
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filters */}
          <aside className="hidden lg:block">
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </h2>
              <FilterPanel />
            </Card>
          </aside>

          {/* Mobile Filters */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="w-full mb-4">
                  <Filter className="h-4 w-4 mr-2" />
                  Show Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterPanel />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Spaces Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Loading spaces...</p>
              </div>
            ) : spaces.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No spaces found matching your criteria.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {spaces.map(space => (
                    <Card key={space.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                      <div className="relative h-48">
                        <Image
                          src={space.images[0]}
                          alt={space.name}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-semibold">
                          {space.type === 'coworking' ? 'Coworking' : 'Private Office'}
                        </div>
                      </div>
                      <CardHeader>
                        <CardTitle className="line-clamp-1">{space.name}</CardTitle>
                        <CardDescription className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                          <span className="line-clamp-1">{space.location}, {space.cityName}</span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="text-2xl font-bold text-[#1E88E5]">
                              ₹{space.price.toLocaleString()}
                            </p>
                            <p className="text-sm text-gray-500">per month</p>
                          </div>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                            <span className="font-medium">{space.rating}</span>
                            <span className="text-sm text-gray-500 ml-1">({space.reviews})</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2">{space.description}</p>
                      </CardContent>
                      <CardFooter className="gap-2">
                        <Link href={`/coworking/${space.city}/${space.slug}`} className="flex-1">
                          <Button className="w-full bg-[#1E88E5] hover:bg-[#1976D2]">
                            View Details
                          </Button>
                        </Link>
                        <Button variant="outline" className="flex-1">
                          Enquire Now
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-8">
                    <Button
                      variant="outline"
                      onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                      disabled={pagination.page === 1}
                    >
                      Previous
                    </Button>
                    <span className="text-sm text-gray-600">
                      Page {pagination.page} of {pagination.totalPages}
                    </span>
                    <Button
                      variant="outline"
                      onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                      disabled={pagination.page === pagination.totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}