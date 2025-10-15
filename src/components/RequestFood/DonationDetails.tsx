import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  CheckCircle,
  MapPin,
  Clock,
  Package,
  Phone,
  User,
  ArrowLeft,
} from "lucide-react";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../context/AuthContext";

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
  status: string;
}

export function DonationDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [donation, setDonation] = useState<DonationDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    const fetchDonationDetails = async () => {
      if (!id) return;

      try {
        const { data, error } = await supabase
          .from("donations")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        setDonation(data);
      } catch (err) {
        setError("Failed to fetch donation details");
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDonationDetails();
  }, [id]);

  const handleClaim = async () => {
    if (!user) {
      navigate("/signin", {
        state: { message: "Please sign in as a recipient to claim food." },
      });
      return;
    }

    setError(null);
    setClaiming(true);

    try {
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single<{ role: string }>();

      if (profileError) {
        console.error("Profile fetch error:", profileError);
        throw new Error("Failed to verify your profile. Please try again.");
      }

      if (!profile) {
        throw new Error("Profile not found. Please sign up again.");
      }

      if (profile.role !== "recipient") {
        throw new Error(
          "Only recipients can claim food donations. Please sign up as a recipient."
        );
      }

      if (!donation) {
        throw new Error("Donation not found");
      }

      console.log("Claiming donation:", donation.id);

      const { error: updateError } = await supabase
        .from("donations")
        // @ts-expect-error - Type inference issue
        .update({
          status: "claimed",
          claimed_by: user.id,
          claimed_at: new Date().toISOString(),
        })
        .eq("id", donation.id);

      if (updateError) {
        console.error("Update error:", updateError);
        throw updateError;
      }

      console.log("Donation claimed successfully!");
      navigate("/request/success", {
        state: { donationId: donation.id },
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Failed to claim donation. Please try again.";
      setError(errorMessage);
      console.error("Claim error:", err);
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!donation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Donation not found
          </h2>
          <button
            onClick={() => navigate("/request")}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Donations
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6">
            <div className="flex items-center justify-center mb-8">
              <CheckCircle className="h-12 w-12 text-green-600 mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">
                Donation Details
              </h2>
            </div>

            {donation.images && donation.images.length > 0 && (
              <div className="mb-8">
                <img
                  src={donation.images[0]}
                  alt="Food"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">
                  Food Details
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Package className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Description</p>
                      <p className="text-gray-600">
                        {donation.food_description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Package className="h-5 w-5 text-green-600 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Quantity</p>
                      <p className="text-gray-600">{donation.quantity}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-green-600 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Best Before</p>
                      <p className="text-gray-600">
                        {new Date(donation.expiry_time).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">
                  Pickup Details
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <User className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Donor Name</p>
                      <p className="text-gray-600">{donation.name}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">
                        Contact Number
                      </p>
                      <p className="text-gray-600">{donation.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">
                        Pickup Address
                      </p>
                      <p className="text-gray-600">{donation.address}</p>
                      <p className="text-gray-600">
                        PIN Code: {donation.pin_code}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {donation.pickup_instructions && (
              <div className="mt-8 p-4 bg-green-50 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Pickup Instructions
                </h3>
                <p className="text-gray-600">{donation.pickup_instructions}</p>
              </div>
            )}

            {error && (
              <div className="mt-8 rounded-md bg-red-50 p-4">
                <div className="flex">
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Error</h3>
                    <div className="mt-2 text-sm text-red-700">{error}</div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => navigate("/request")}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-green-700 bg-green-100 hover:bg-green-200"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Donations
              </button>

              <button
                onClick={handleClaim}
                disabled={claiming || donation.status !== "available"}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {claiming
                  ? "Claiming..."
                  : donation.status === "available"
                  ? "Claim Donation"
                  : "Already Claimed"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
