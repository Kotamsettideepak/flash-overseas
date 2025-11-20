import React from 'react';
import Link from 'next/link';
import { 
  GraduationCap, 
  Globe, 
  FileCheck, 
  Users, 
  BookOpen,
  Award,
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';
import Button from '@/components/ui/Button';

export default function HomePage() {
  // Sample data - in production, fetch from API/database
  const services = [
    {
      icon: <GraduationCap size={32} />,
      title: 'Study Abroad Counseling',
      description: 'Expert guidance to choose the right country, university, and course for your career goals.',
    },
    {
      icon: <BookOpen size={32} />,
      title: 'Test Preparation',
      description: 'Comprehensive coaching for IELTS, PTE, TOEFL, GRE, and other standardized tests.',
    },
    {
      icon: <FileCheck size={32} />,
      title: 'Visa Assistance',
      description: 'End-to-end visa processing support with high success rates.',
    },
    {
      icon: <Globe size={32} />,
      title: 'University Application',
      description: 'Streamlined application process for top universities worldwide.',
    },
  ];

  const destinations = [
    { name: 'USA', flag: '🇺🇸', count: '500+ Universities' },
    { name: 'UK', flag: '🇬🇧', count: '200+ Universities' },
    { name: 'Canada', flag: '🇨🇦', count: '150+ Universities' },
    { name: 'Australia', flag: '🇦🇺', count: '100+ Universities' },
    { name: 'Germany', flag: '🇩🇪', count: '80+ Universities' },
    { name: 'New Zealand', flag: '🇳🇿', count: '50+ Universities' },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      country: 'USA',
      university: 'Stanford University',
      course: 'MS in Computer Science',
      rating: 5,
      text: 'Flash Overseas made my dream of studying at Stanford a reality. Their guidance was invaluable!',
      image: null,
    },
    {
      name: 'Rahul Kumar',
      country: 'Canada',
      university: 'University of Toronto',
      course: 'MBA',
      rating: 5,
      text: 'The visa process was so smooth with their help. Highly recommend their services!',
      image: null,
    },
    {
      name: 'Anjali Patel',
      country: 'UK',
      university: 'University of Oxford',
      course: 'MA in Economics',
      rating: 5,
      text: 'Professional, knowledgeable, and supportive throughout my entire journey.',
      image: null,
    },
  ];

  const stats = [
    { value: '10,000+', label: 'Students Counseled' },
    { value: '50+', label: 'Countries' },
    { value: '98%', label: 'Visa Success Rate' },
    { value: '15+', label: 'Years Experience' },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/patterns/grid.svg')] opacity-10"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Gateway to <span className="text-yellow-300">Global Education</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Expert guidance for studying abroad. Turn your international education dreams into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100 w-full sm:w-auto">
                  Get Free Counseling
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/destinations">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                  Explore Destinations
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions for your study abroad journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-primary-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg">
                View All Services
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Study Destinations
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore opportunities across the globe
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {destinations.map((destination, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-primary-50 to-blue-50 p-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="text-5xl mb-3">{destination.flag}</div>
                <h3 className="font-heading text-lg font-semibold mb-2 text-gray-900">
                  {destination.name}
                </h3>
                <p className="text-sm text-gray-600">{destination.count}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/destinations">
              <Button size="lg">
                Explore All Destinations
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Hear from students who achieved their dreams with our guidance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" className="text-yellow-300" />
                  ))}
                </div>
                <p className="text-lg mb-6 italic">"{testimonial.text}"</p>
                <div className="pt-4 border-t border-white/20">
                  <div className="font-semibold text-lg">{testimonial.name}</div>
                  <div className="text-sm text-blue-100">{testimonial.course}</div>
                  <div className="text-sm text-blue-200">{testimonial.university}, {testimonial.country}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Flash Overseas?
              </h2>
              <div className="space-y-4">
                {[
                  'Personalized counseling for every student',
                  'Expert guidance from experienced counselors',
                  'High visa success rate',
                  'Partnerships with top universities worldwide',
                  'End-to-end support from application to arrival',
                  'Post-arrival assistance and support',
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                    <span className="text-lg text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/about">
                  <Button size="lg">
                    Learn More About Us
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-100 to-blue-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                <Award size={200} className="text-primary-600 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container-custom text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Get in touch with our expert counselors today for a free consultation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-primary-600 hover:bg-primary-700 w-full sm:w-auto">
                Book Free Consultation
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <a href="tel:+919876543210">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                Call Us Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
