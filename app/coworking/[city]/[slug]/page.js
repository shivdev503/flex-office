'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { Building2, MapPin, Star, Check, ChevronLeft, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Dynamic import for Leaflet to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);

export default function SpaceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const { city, slug } = params;

  const [space, setSpace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchSpaceDetails();
  }, [slug]);

  const fetchSpaceDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/spaces/${slug}`);
      const data = await response.json();

      if (data.success) {
        setSpace(data.space);
      } else {
        toast({
          title: 'Error',
          description: 'Space not found',
          variant: 'destructive'
        });
      }
    } catch (error) {
      console.error('Error fetching space:', error);
      toast({
        title: 'Error',
        description: 'Failed to load space details',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...enquiryForm,
          spaceId: space?.id,
          spaceName: space?.name,
          city: space?.cityName
        })
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'Enquiry Submitted!',
          description: 'Our team will contact you soon.'
        });
        setEnquiryForm({ name: '', email: '', phone: '', message: '' });
      } else {
        toast({
          title: 'Error',
          description: data.error || 'Something went wrong',
          variant: 'destructive'
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to submit enquiry',
        variant: 'destructive'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-500">Loading space details...</p>
      </div>
    );
  }

  if (!space) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-gray-500 mb-4">Space not found</p>
          <Button onClick={() => router.push('/')}>Go to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-[#1E88E5]" />
              <span className="text-2xl font-bold text-[#1E88E5]">FlexOffice</span>
            </Link>
            <Button onClick={() => router.push(`/coworking/${city}`)} variant="ghost">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back to Listings
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="overflow-hidden">
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={0}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                className="h-[400px]"
              >
                {space.images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <div className="relative h-[400px]">
                      <Image
                        src={image}
                        alt={`${space.name} - Image ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Card>

            {/* Space Info */}
            <Card className="p-6">
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{space.name}</h1>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="h-4 w-4 mr-1" />
                      {space.address}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-[#1E88E5]">
                      ₹{space.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500">per month</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                  <span className="font-semibold mr-1">{space.rating}</span>
                  <span className="text-gray-500">({space.reviews} reviews)</span>
                  <span className="ml-4 px-3 py-1 bg-[#1E88E5]/10 text-[#1E88E5] rounded-full text-sm font-medium">
                    {space.type === 'coworking' ? 'Coworking' : 'Private Office'}
                  </span>
                </div>
              </div>
            </Card>

            {/* Tabs */}
            <Card>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start border-b rounded-none h-auto p-0">
                  <TabsTrigger value="overview" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#1E88E5]">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="amenities" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#1E88E5]">
                    Amenities
                  </TabsTrigger>
                  <TabsTrigger value="location" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#1E88E5]">
                    Location
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="p-6">
                  <h2 className="text-xl font-semibold mb-4">About This Space</h2>
                  <p className="text-gray-600 mb-6">{space.description}</p>
                  <p className="text-gray-600">
                    This {space.type === 'coworking' ? 'coworking space' : 'private office'} offers a professional environment with modern amenities. Perfect for freelancers, startups, and established businesses looking for flexible workspace solutions.
                  </p>
                </TabsContent>

                <TabsContent value="amenities" className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Available Amenities</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {space.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center mr-3">
                          <Check className="h-4 w-4 text-green-600" />
                        </div>
                        <span className="text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="location" className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Location</h2>
                  <div className="mb-4">
                    <p className="text-gray-600 flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {space.address}
                    </p>
                  </div>
                  <div className="h-[400px] rounded-lg overflow-hidden">
                    {typeof window !== 'undefined' && (
                      <MapContainer
                        center={[space.latitude, space.longitude]}
                        zoom={15}
                        style={{ height: '100%', width: '100%' }}
                      >
                        <TileLayer
                          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        />
                        <Marker position={[space.latitude, space.longitude]}>
                          <Popup>{space.name}</Popup>
                        </Marker>
                      </MapContainer>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          {/* Right Column - Enquiry Form */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-xl">Enquire About This Space</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div>
                    <Input
                      placeholder="Your Name"
                      value={enquiryForm.name}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Email Address"
                      value={enquiryForm.email}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="tel"
                      placeholder="Phone Number"
                      value={enquiryForm.phone}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Textarea
                      placeholder="Your Message (Optional)"
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                      rows={4}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#FFB300] hover:bg-[#FFA000] text-gray-900"
                  >
                    {submitting ? 'Submitting...' : 'Send Enquiry'}
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t">
                  <p className="text-sm text-gray-600 mb-3">Or contact us directly:</p>
                  <div className="space-y-2">
                    <a href="tel:+919876543210" className="flex items-center text-sm text-gray-700 hover:text-[#1E88E5]">
                      <Phone className="h-4 w-4 mr-2" />
                      +91 9876543210
                    </a>
                    <a href="mailto:info@flexoffice.com" className="flex items-center text-sm text-gray-700 hover:text-[#1E88E5]">
                      <Mail className="h-4 w-4 mr-2" />
                      info@flexoffice.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}