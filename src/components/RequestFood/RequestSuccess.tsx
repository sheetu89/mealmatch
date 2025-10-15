import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface DonationDetails {
  id: string;
  name: string;
  phone: string;
  address: string;
  pin_code: string;
  food_description: string;
  quantity: string;
  expiry_time: string;
  pickup_instructions: string;
  images: string[];
}

export function RequestSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const [donation, setDonation] = useState<DonationDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDonationDetails = async () => {
      if (!location.state?.donationId) {
        navigate('/request');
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
          to="/request"
          className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md shadow-sm"
        >
          Back to Donations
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
              Food Claimed Successfully!
            </h2>
            <p className="text-gray-700 mb-8">
              Thank you for claiming the food. Please contact the donor to arrange pickup.
              Together, we can make a difference in reducing food wastage and helping those in need.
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

            <div className="flex flex-col items-center">
              <p className="font-medium text-gray-800 mb-2">Donor Name: {donation.name}</p>
              <p className="font-medium text-gray-800 mb-2">
                Contact: <a href={`tel:${donation.phone}`}>{donation.phone}</a>
              </p>
              <p className="font-medium text-gray-800 mb-2">
                Pickup Address: {donation.address}, PIN: {donation.pin_code}
              </p>
            </div>

            <div className="mt-8 space-x-4">
              <Link
                to="/request"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md shadow-sm"
              >
                View More Donations
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
