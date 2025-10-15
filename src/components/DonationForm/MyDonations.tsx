import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Package, Users } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

interface Donation {
  id: string;
  food_description: string;
  quantity: string;
  pin_code: string;
  expiry_time: string;
  status: string;
  created_at: string;
  claimed_by: string | null;
  claimed_at: string | null;
  images: string[];
}

export function MyDonations() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/signin');
      return;
    }

    const fetchMyDonations = async () => {
      try {
        const { data, error } = await supabase
          .from('donations')
          .select('*')
          .eq('donor_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setDonations(data || []);
      } catch (err) {
        setError('Failed to fetch your donations');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyDonations();
  }, [user, navigate]);

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      available: 'bg-green-100 text-green-800',
      claimed: 'bg-blue-100 text-blue-800',
      completed: 'bg-gray-100 text-gray-800'
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[status as keyof typeof statusStyles]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Donations</h1>
          <p className="text-lg text-gray-600">Track and manage your food donations</p>
        </div>

        {error && (
          <div className="rounded-md bg-red-50 p-4 mb-8">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <div className="mt-2 text-sm text-red-700">{error}</div>
              </div>
            </div>
          </div>
        )}

        {donations.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <Package className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No donations yet</h3>
            <p className="mt-1 text-sm text-gray-500">Start by creating your first donation.</p>
            <button
              onClick={() => navigate('/donate')}
              className="mt-4 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
            >
              Create Donation
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {donations.map((donation) => (
              <div key={donation.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                {donation.images?.[0] && (
                  <img
                    src={donation.images[0]}
                    alt="Food"
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start">
                      <Package className="h-5 w-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                          {donation.food_description}
                        </h3>
                        <p className="text-gray-600 mt-1">Quantity: {donation.quantity}</p>
                      </div>
                    </div>
                    {getStatusBadge(donation.status)}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-gray-600">PIN Code: {donation.pin_code}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-gray-600">
                        Posted on: {new Date(donation.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    {donation.claimed_by && (
                      <div className="flex items-center text-sm">
                        <Users className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-gray-600">
                          Claimed on: {new Date(donation.claimed_at!).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => navigate(`/request/${donation.id}`)}
                    className="mt-4 w-full flex justify-center items-center px-4 py-2 border border-green-600 rounded-md shadow-sm text-sm font-medium text-green-600 bg-white hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}