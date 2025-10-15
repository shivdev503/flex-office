'use client';

import Link from 'next/link';
import { Building2, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ColivingPage() {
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

      {/* Content */}
      <div className="container mx-auto px-4 py-20">
        <Card className="max-w-2xl mx-auto p-12 text-center">
          <CardHeader>
            <CardTitle className="text-4xl mb-4">Coliving Spaces</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-gray-600 mb-8">
              Our coliving spaces feature is coming soon! We're working hard to bring you the best coliving options across India.
            </p>
            <Link href="/">
              <Button className="bg-[#1E88E5] hover:bg-[#1976D2]">
                Explore Coworking Spaces
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}