'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Building2, ChevronLeft, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: '10 Benefits of Coworking Spaces for Startups',
      excerpt: 'Discover how coworking spaces can accelerate your startup\'s growth with networking opportunities and flexible workspace solutions.',
      image: 'https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450',
      author: 'Rahul Kumar',
      date: 'March 15, 2025',
      category: 'Coworking'
    },
    {
      id: 2,
      title: 'How to Choose the Perfect Coworking Space',
      excerpt: 'A comprehensive guide to finding the ideal coworking space that matches your work style, budget, and location preferences.',
      image: 'https://images.unsplash.com/photo-1626187853752-898f59dc180e',
      author: 'Priya Sharma',
      date: 'March 12, 2025',
      category: 'Guide'
    },
    {
      id: 3,
      title: 'The Future of Work: Remote and Hybrid Models',
      excerpt: 'Exploring how coworking spaces are adapting to the new normal of remote and hybrid work arrangements.',
      image: 'https://images.unsplash.com/photo-1626187890723-04ce3dbdc42a',
      author: 'Amit Patel',
      date: 'March 10, 2025',
      category: 'Trends'
    },
    {
      id: 4,
      title: 'Top Coworking Cities in India 2025',
      excerpt: 'A detailed look at the best cities for coworking in India, featuring Bangalore, Delhi, Mumbai, and more.',
      image: 'https://images.unsplash.com/photo-1505409859467-3a796fd5798e',
      author: 'Sneha Reddy',
      date: 'March 8, 2025',
      category: 'Cities'
    },
    {
      id: 5,
      title: 'Coworking Space Amenities That Matter',
      excerpt: 'Learn which amenities are essential for a productive coworking experience and which ones are just nice to have.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
      author: 'Vikram Singh',
      date: 'March 5, 2025',
      category: 'Tips'
    },
    {
      id: 6,
      title: 'Networking in Coworking Spaces: Best Practices',
      excerpt: 'Maximize your networking opportunities in coworking spaces with these proven strategies and tips.',
      image: 'https://images.unsplash.com/photo-1497215842964-222b430dc094',
      author: 'Meera Gupta',
      date: 'March 3, 2025',
      category: 'Networking'
    }
  ];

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
            <Link href="/">
              <Button variant="ghost">
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#1E88E5] to-[#1976D2] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Blog</h1>
          <p className="text-xl opacity-90">Insights, tips, and trends in coworking spaces</p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#FFB300] text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-2 hover:text-[#1E88E5] transition">
                  {post.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {post.date}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}