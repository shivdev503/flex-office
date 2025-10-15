'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, MapPin, Building2, Users, Shield, Clock, Zap, Phone, Mail, Star, ChevronRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function HomePage() {
  const [cities, setCities] = useState([]);
  const [featuredSpaces, setFeaturedSpaces] = useState([]);
  const [searchCity, setSearchCity] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [searchBudget, setSearchBudget] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchCities();
    fetchFeaturedSpaces();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await fetch('/api/cities');
      const data = await response.json();
      if (data.success) {
        setCities(data.cities);
      }
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  };

  const fetchFeaturedSpaces = async () => {
    try {
      const response = await fetch('/api/featured-spaces');
      const data = await response.json();
      if (data.success) {
        setFeaturedSpaces(data.spaces);
      }
    } catch (error) {
      console.error('Error fetching featured spaces:', error);
    }
  };

  const handleSearch = () => {
    if (!searchCity) {
      toast({
        title: 'Please select a city',
        variant: 'destructive'
      });
      return;
    }
    const params = new URLSearchParams();
    params.set('city', searchCity);
    if (searchType !== 'all') params.set('type', searchType);
    if (searchBudget) params.set('maxPrice', searchBudget);
    window.location.href = `/coworking/${searchCity}?${params.toString()}`;
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiryForm)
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
      setLoading(false);
    }
  };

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

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-[#1E88E5] transition">
                Home
              </Link>
              <Link href="/coworking/delhi" className="text-gray-700 hover:text-[#1E88E5] transition">
                Coworking
              </Link>
              <Link href="/coliving" className="text-gray-700 hover:text-[#1E88E5] transition">
                Coliving
              </Link>
              <Link href="/virtual-office" className="text-gray-700 hover:text-[#1E88E5] transition">
                Virtual Office
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-[#1E88E5] transition">
                Blog
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-[#1E88E5] transition">
                Contact
              </Link>
            </nav>

            <Button className="hidden md:inline-flex bg-[#FFB300] hover:bg-[#FFA000] text-gray-900">
              List Your Space
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <Link href="/" className="text-gray-700 hover:text-[#1E88E5]">
                  Home
                </Link>
                <Link href="/coworking/delhi" className="text-gray-700 hover:text-[#1E88E5]">
                  Coworking
                </Link>
                <Link href="/coliving" className="text-gray-700 hover:text-[#1E88E5]">
                  Coliving
                </Link>
                <Link href="/virtual-office" className="text-gray-700 hover:text-[#1E88E5]">
                  Virtual Office
                </Link>
                <Link href="/blog" className="text-gray-700 hover:text-[#1E88E5]">
                  Blog
                </Link>
                <Link href="/contact" className="text-gray-700 hover:text-[#1E88E5]">
                  Contact
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450"
            alt="Coworking Space"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Find Your Perfect Workspace
            </h1>
            <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
              Discover coworking spaces, private offices, and coliving spaces across India
            </p>

            {/* Search Bar */}
            <Card className="max-w-4xl mx-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Select value={searchCity} onValueChange={setSearchCity}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select City" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map(city => (
                      <SelectItem key={city.id} value={city.slug}>
                        {city.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={searchType} onValueChange={setSearchType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Space Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="coworking">Coworking</SelectItem>
                    <SelectItem value="private-office">Private Office</SelectItem>
                    <SelectItem value="coliving">Coliving</SelectItem>
                  </SelectContent>
                </Select>

                <Input
                  type="number"
                  placeholder="Max Budget"
                  value={searchBudget}
                  onChange={(e) => setSearchBudget(e.target.value)}
                />

                <Button
                  onClick={handleSearch}
                  className="bg-[#1E88E5] hover:bg-[#1976D2] text-white"
                >
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Popular Cities */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Popular Cities</h2>
            <p className="text-gray-600 text-lg">Find coworking spaces in major cities across India</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cities.map((city, index) => (
              <motion.div
                key={city.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={`/coworking/${city.slug}`}>
                  <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
                    <div className="relative h-48">
                      <Image
                        src={city.image}
                        alt={city.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-2xl font-bold mb-1">{city.name}</h3>
                        <p className="text-sm">{city.spacesCount}+ Spaces</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Spaces */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Workspaces</h2>
            <p className="text-gray-600 text-lg">Handpicked premium coworking spaces for you</p>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000 }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="pb-12"
          >
            {featuredSpaces.map(space => (
              <SwiperSlide key={space.id}>
                <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative h-48">
                    <Image
                      src={space.images[0]}
                      alt={space.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{space.name}</CardTitle>
                    <CardDescription className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {space.location}, {space.cityName}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-[#1E88E5]">
                          ₹{space.price.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500">per month</p>
                      </div>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="font-medium">{space.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/coworking/${space.city}/${space.slug}`} className="w-full">
                      <Button className="w-full bg-[#FFB300] hover:bg-[#FFA000] text-gray-900">
                        View Details
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#1E88E5] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose FlexOffice?</h2>
            <p className="text-lg opacity-90">We make finding your perfect workspace simple and hassle-free</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              whileHover={{ y: -10 }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur"
            >
              <Shield className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Verified Spaces</h3>
              <p className="opacity-90">All spaces are verified and quality checked</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur"
            >
              <Users className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Expert Help</h3>
              <p className="opacity-90">Dedicated team to help you find the right space</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur"
            >
              <Zap className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
              <p className="opacity-90">Competitive pricing with exclusive deals</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur"
            >
              <Clock className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Flexibility</h3>
              <p className="opacity-90">Monthly, quarterly, or yearly plans available</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 text-lg">Real experiences from real people</p>
          </div>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 6000 }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="pb-12"
          >
            {[
              {
                name: 'Rahul Sharma',
                role: 'Startup Founder',
                content: 'FlexOffice helped me find the perfect coworking space for my team. The process was smooth and hassle-free!',
                rating: 5
              },
              {
                name: 'Priya Mehta',
                role: 'Freelance Designer',
                content: 'Amazing platform with great options. I found my ideal workspace within a day. Highly recommended!',
                rating: 5
              },
              {
                name: 'Amit Patel',
                role: 'Tech Company CEO',
                content: 'The team at FlexOffice is very professional. They understood our needs and found us the best office space.',
                rating: 5
              },
              {
                name: 'Sneha Reddy',
                role: 'Marketing Manager',
                content: 'Great variety of spaces to choose from. The filters made it easy to find exactly what I was looking for.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <SwiperSlide key={index}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <CardTitle>{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{testimonial.content}</p>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1E88E5] to-[#1976D2] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Talk to Our Expert</h2>
              <p className="text-lg opacity-90">Have questions? Our team is here to help you find the perfect workspace</p>
            </div>

            <Card className="p-8">
              <form onSubmit={handleEnquirySubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <Input
                    placeholder="Your Name"
                    value={enquiryForm.name}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                    required
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={enquiryForm.email}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                    required
                  />
                </div>
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={enquiryForm.phone}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                  required
                  className="mb-4"
                />
                <Textarea
                  placeholder="Your Message"
                  value={enquiryForm.message}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                  rows={4}
                  className="mb-4"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#FFB300] hover:bg-[#FFA000] text-gray-900"
                >
                  {loading ? 'Submitting...' : 'Submit Enquiry'}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="h-8 w-8 text-[#1E88E5]" />
                <span className="text-2xl font-bold">FlexOffice</span>
              </div>
              <p className="text-gray-400 mb-4">
                Your trusted partner in finding the perfect workspace across India.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 16.892c-2.102.144-6.784.144-8.883 0C5.282 16.736 5.017 15.622 5 12c.017-3.629.285-4.736 2.558-4.892 2.099-.144 6.782-.144 8.883 0C18.718 7.264 18.982 8.378 19 12c-.018 3.629-.285 4.736-2.559 4.892zM10 9.658l4.917 2.338L10 14.342V9.658z"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-400 hover:text-white transition">Home</Link></li>
                <li><Link href="/coworking/delhi" className="text-gray-400 hover:text-white transition">Coworking Spaces</Link></li>
                <li><Link href="/coliving" className="text-gray-400 hover:text-white transition">Coliving Spaces</Link></li>
                <li><Link href="/virtual-office" className="text-gray-400 hover:text-white transition">Virtual Offices</Link></li>
                <li><Link href="/blog" className="text-gray-400 hover:text-white transition">Blog</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Cities</h3>
              <ul className="space-y-2">
                {cities.slice(0, 6).map(city => (
                  <li key={city.id}>
                    <Link href={`/coworking/${city.slug}`} className="text-gray-400 hover:text-white transition">
                      {city.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-400">
                  <Phone className="h-4 w-4 mr-2" />
                  +91 9876543210
                </li>
                <li className="flex items-center text-gray-400">
                  <Mail className="h-4 w-4 mr-2" />
                  info@flexoffice.com
                </li>
                <li className="flex items-start text-gray-400">
                  <MapPin className="h-4 w-4 mr-2 mt-1" />
                  <span>123 Business Park, Delhi, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 FlexOffice. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}