import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Clock, Package, ArrowRight } from "lucide-react";
import { supabase } from "../../lib/supabase";

interface Donation {
  id: string;
  name: string;
  food_description: string;
  quantity: string;
  pin_code: string;
  expiry_time: string;
  status: string;
  images: string[] | null;
  created_at: string;
}

export function RequestFood() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchDonations = async () => {
    try {
      const { data, error } = await supabase
        .from("donations")
        .select("*")
        .eq("status", "available")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setDonations(data || []);
    } catch (err) {
      setError("Failed to fetch donations");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleViewDetails = (donationId: string) => {
    navigate(`/request/${donationId}`);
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Available Food Donations
          </h1>
          <p className="text-lg text-gray-600">
            Help reduce food waste by claiming available donations
          </p>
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
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              No donations available
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Check back later for new donations.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {donations.map((donation) => (
              <div
                key={donation.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                {/* Show donation image if available */}
                {donation.images && donation.images.length > 0 && (
                  <div className="h-48 w-full overflow-hidden">
                    <img
                      src={donation.images[0]}
                      alt={donation.food_description}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-start mb-4">
                    <Package className="h-5 w-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                        {donation.food_description}
                      </h3>
                      <p className="text-gray-600 mt-1">
                        Quantity: {donation.quantity}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-gray-600">
                        PIN Code: {donation.pin_code}
                      </span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-gray-600">
                        Expires:{" "}
                        {new Date(donation.expiry_time).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleViewDetails(donation.id)}
                    className="mt-4 w-full flex justify-center items-center px-4 py-2 border border-green-600 rounded-md shadow-sm text-sm font-medium text-green-600 bg-white hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4" />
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
