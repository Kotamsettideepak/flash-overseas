'use client';

import React from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  FileText, 
  Globe, 
  MessageSquare,
  TrendingUp,
  Calendar
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  React.useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const stats = [
    { label: 'Total Inquiries', value: '0', icon: MessageSquare, color: 'bg-blue-500' },
    { label: 'Services', value: '0', icon: FileText, color: 'bg-green-500' },
    { label: 'Destinations', value: '0', icon: Globe, color: 'bg-purple-500' },
    { label: 'Testimonials', value: '0', icon: Users, color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="container-custom py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="font-heading text-3xl font-bold text-gray-900">
                Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Welcome back, {session.user?.name}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} text-white p-3 rounded-lg`}>
                  <stat.icon size={24} />
                </div>
                <TrendingUp className="text-green-500" size={20} />
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="font-heading text-xl font-semibold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left">
              <FileText className="text-primary-600 mb-2" size={24} />
              <div className="font-semibold text-gray-900">Manage Services</div>
              <div className="text-sm text-gray-600">Add or edit services</div>
            </button>
            <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left">
              <Globe className="text-primary-600 mb-2" size={24} />
              <div className="font-semibold text-gray-900">Manage Destinations</div>
              <div className="text-sm text-gray-600">Add or edit destinations</div>
            </button>
            <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left">
              <Users className="text-primary-600 mb-2" size={24} />
              <div className="font-semibold text-gray-900">Manage Testimonials</div>
              <div className="text-sm text-gray-600">Add or edit testimonials</div>
            </button>
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="font-heading text-xl font-semibold text-gray-900 mb-4">
            Recent Inquiries
          </h2>
          <div className="text-center py-8 text-gray-500">
            <MessageSquare size={48} className="mx-auto mb-3 opacity-30" />
            <p>No inquiries yet</p>
            <p className="text-sm mt-1">New inquiries will appear here</p>
          </div>
        </div>
      </div>
    </div>
  );
}

