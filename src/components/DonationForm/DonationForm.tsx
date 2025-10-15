import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { MapPin, Clock, Package, Phone, User, X } from "lucide-react";

interface DonationFormData {
  name: string;
  phone: string;
  address: string;
  pinCode: string;
  foodDescription: string;
  quantity: string;
  expiryTime: string;
  pickupInstructions: string;
}

export function DonationForm() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [images, setImages] = useState<FileList | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [formData, setFormData] = useState<DonationFormData>({
    name: "",
    phone: "",
    address: "",
    pinCode: "",
    foodDescription: "",
    quantity: "",
    expiryTime: "",
    pickupInstructions: "",
  });

  useEffect(() => {
    const checkUserRole = async () => {
      if (!user) {
        navigate("/signin", {
          state: { message: "Please sign in to donate food." },
        });
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single<{ role: string }>();

      console.log("DonationForm - User:", user.id);
      console.log("DonationForm - Profile:", profile);
      console.log("DonationForm - Profile Error:", profileError);

      if (!profile) {
        setError("Profile not found. Please sign up again or contact support.");
        console.error("Profile does not exist for user:", user.id);
        return;
      }

      if (profile.role !== "donor") {
        console.error("User role is not donor:", profile.role);
        setError(
          `Only donors can donate food. Your current role is: ${profile.role}`
        );
        setTimeout(() => navigate("/"), 3000);
      }
    };

    checkUserRole();
  }, [user, navigate]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImages(e.target.files);

      // Create preview URLs for selected images
      const previews: string[] = [];
      Array.from(e.target.files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          previews.push(reader.result as string);
          if (previews.length === e.target.files!.length) {
            setImagePreviews(previews);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemoveImage = (index: number) => {
    if (!images) return;

    // Remove from previews
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImagePreviews(newPreviews);

    // Remove from FileList (convert to array, filter, convert back)
    const dt = new DataTransfer();
    Array.from(images).forEach((file, i) => {
      if (i !== index) dt.items.add(file);
    });
    setImages(dt.files.length > 0 ? dt.files : null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate("/signin", {
        state: { message: "Please sign in to donate food." },
      });
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Upload images first if any
      const imageUrls: string[] = [];
      if (images) {
        for (let i = 0; i < images.length; i++) {
          const file = images[i];
          const fileExt = file.name.split(".").pop();
          const fileName = `${Math.random()}.${fileExt}`;
          const filePath = `${user.id}/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from("donation-images")
            .upload(filePath, file);

          if (uploadError) throw uploadError;

          const {
            data: { publicUrl },
          } = supabase.storage.from("donation-images").getPublicUrl(filePath);

          imageUrls.push(publicUrl);
        }
      }

      // Create the donation record
      const { data, error: insertError } = await supabase
        .from("donations")
        // @ts-expect-error - Type inference issue
        .insert({
          donor_id: user.id,
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          pin_code: formData.pinCode,
          food_description: formData.foodDescription,
          quantity: formData.quantity,
          expiry_time: formData.expiryTime,
          pickup_instructions: formData.pickupInstructions,
          images: imageUrls,
          status: "available",
        })
        .select()
        .single();

      if (insertError) throw insertError;
      if (!data) throw new Error("Failed to create donation");

      // @ts-expect-error - data type inference issue
      navigate("/donations/success", { state: { donationId: data.id } });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred while submitting your donation."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white py-8 px-6 shadow-lg sm:rounded-lg sm:px-10 border border-gray-300">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6 text-center">
            Donate Food
          </h2>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded relative">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Donor Details Section */}
            <div className="space-y-6">
              <h3 className="text-xl font-medium text-gray-900">
                Donor Details
              </h3>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="flex items-center text-sm font-medium text-gray-700"
                  >
                    <User className="h-5 w-5 mr-2 text-green-600" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="flex items-center text-sm font-medium text-gray-700"
                  >
                    <Phone className="h-5 w-5 mr-2 text-green-600" />
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter your contact number"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="flex items-center text-sm font-medium text-gray-700"
                >
                  <MapPin className="h-5 w-5 mr-2 text-green-600" />
                  Pickup Address
                </label>
                <input
                  type="text"
                  name="address"
                  id="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500"
                  placeholder="Enter the pickup address"
                />
              </div>

              <div>
                <label
                  htmlFor="pinCode"
                  className="flex items-center text-sm font-medium text-gray-700"
                >
                  <MapPin className="h-5 w-5 mr-2 text-green-600" />
                  PIN Code
                </label>
                <input
                  type="text"
                  name="pinCode"
                  id="pinCode"
                  required
                  value={formData.pinCode}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500"
                  placeholder="Enter the PIN code"
                  pattern="[0-9]{6}"
                  title="Please enter a valid 6-digit PIN code"
                  maxLength={6}
                />
              </div>
            </div>

            {/* Food Details Section */}
            <div className="space-y-6">
              <h3 className="text-xl font-medium text-gray-900">
                Food Details
              </h3>

              <div>
                <label
                  htmlFor="foodDescription"
                  className="flex items-center text-sm font-medium text-gray-700"
                >
                  <Package className="h-5 w-5 mr-2 text-green-600" />
                  Food Description
                </label>
                <textarea
                  name="foodDescription"
                  id="foodDescription"
                  required
                  value={formData.foodDescription}
                  onChange={handleInputChange}
                  rows={3}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500"
                  placeholder="Describe the food items you're donating..."
                />
              </div>

              <div>
                <label
                  htmlFor="quantity"
                  className="flex items-center text-sm font-medium text-gray-700"
                >
                  <Package className="h-5 w-5 mr-2 text-green-600" />
                  Quantity
                </label>
                <input
                  type="text"
                  name="quantity"
                  id="quantity"
                  required
                  value={formData.quantity}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500"
                  placeholder="e.g., 5 kg, 10 meals, etc."
                />
              </div>

              <div>
                <label
                  htmlFor="expiryTime"
                  className="flex items-center text-sm font-medium text-gray-700"
                >
                  <Clock className="h-5 w-5 mr-2 text-green-600" />
                  Best Before
                </label>
                <input
                  type="datetime-local"
                  name="expiryTime"
                  id="expiryTime"
                  required
                  value={formData.expiryTime}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500"
                />
              </div>

              <div>
                <label
                  htmlFor="pickupInstructions"
                  className="flex items-center text-sm font-medium text-gray-700"
                >
                  <MapPin className="h-5 w-5 mr-2 text-green-600" />
                  Pickup Instructions
                </label>
                <textarea
                  name="pickupInstructions"
                  id="pickupInstructions"
                  value={formData.pickupInstructions}
                  onChange={handleInputChange}
                  rows={2}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500"
                  placeholder="Any specific instructions for pickup..."
                />
              </div>

              <div>
                <label className="flex items-center text-sm font-medium text-gray-700">
                  Food Images
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="mt-1 block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-md file:border-0
                    file:text-sm file:font-semibold
                    file:bg-green-50 file:text-green-700
                    hover:file:bg-green-100"
                />
                <p className="mt-2 text-sm text-gray-500">
                  Upload up to 3 images of the food items (optional)
                </p>

                {/* Image Previews */}
                {imagePreviews.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {imagePreviews.map((preview, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          className="h-32 w-full object-cover rounded-lg border-2 border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                          title="Remove image"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-md bg-red-50 p-4 mt-4">
                <div className="flex">
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Error</h3>
                    <div className="mt-2 text-sm text-red-700">{error}</div>
                  </div>
                </div>
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3 px-6 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Submit Donation"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
