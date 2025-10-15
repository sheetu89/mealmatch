import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface DonationDetails {
  id: string;
  food_description: string;
  quantity: string;
  address: string;
  pin_code: string;
  expiry_time: string;
  pickup_instructions: string;
  images: string[];
}

export function DonationSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const [donation, setDonation] = useState<DonationDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDonationDetails = async () => {
      if (!location.state?.donationId) {
        navigate('/donate');
        return;
      }

      try {
        const { data, error } = await supabase
          .from('donations')
          .select('*')
          .eq('id', location.state.donationId)
          .single();

        if (error) throw error;
        setDonation(data);
      } catch (err) {
        setError('Failed to fetch donation details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDonationDetails();
  }, [location.state?.donationId, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error || !donation) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12 px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h2>
        <p className="text-gray-600 mb-8">{error || 'Donation details not found.'}</p>
        <Link
          to="/donate"
          className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md shadow-sm"
        >
          Create New Donation
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="p-6 text-center">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Donation Posted Successfully!
            </h2>
            <p className="text-gray-700 mb-8">
              Thank you for your generous donation. Your contribution will help reduce food waste
              and support those in need. We'll notify you when someone claims your donation.
            </p>

            {donation.images?.[0] && (
              <div className="mb-8">
                <img
                  src={donation.images[0]}
                  alt="Donation Food"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            )}

            <div className="bg-green-50 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Donation Details</h3>
              <div className="space-y-3 text-left">
                <p className="text-gray-800">
                  <span className="font-medium">Food Description:</span> {donation.food_description}
                </p>
                <p className="text-gray-800">
                  <span className="font-medium">Quantity:</span> {donation.quantity}
                </p>
                <p className="text-gray-800">
                  <span className="font-medium">Pickup Address:</span> {donation.address}
                </p>
                <p className="text-gray-800">
                  <span className="font-medium">PIN Code:</span> {donation.pin_code}
                </p>
                <p className="text-gray-800">
                  <span className="font-medium">Best Before:</span>{' '}
                  {new Date(donation.expiry_time).toLocaleString()}
                </p>
                {donation.pickup_instructions && (
                  <p className="text-gray-800">
                    <span className="font-medium">Pickup Instructions:</span>{' '}
                    {donation.pickup_instructions}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/donate"
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md shadow-sm"
              >
                Create Another Donation
              </Link>
              <Link
                to="/"
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-green-700 bg-green-100 hover:bg-green-200 rounded-md"
              >
                Return to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}