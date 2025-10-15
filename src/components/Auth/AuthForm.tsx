import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { User, Building2, Users, Home, AlertCircle } from "lucide-react";

interface AuthFormProps {
  type: "signin" | "signup";
}

type UserRole = "donor" | "recipient";
type OrganizationType =
  | "restaurant"
  | "individual"
  | "marriage_hall"
  | "catering"
  | "ngo"
  | "volunteer";

const DONOR_TYPES = [
  { value: "restaurant" as const, label: "Restaurant", icon: Building2 },
  { value: "individual" as const, label: "Individual", icon: User },
  { value: "marriage_hall" as const, label: "Marriage Hall", icon: Home },
  { value: "catering" as const, label: "Catering Service", icon: Users },
];

const RECIPIENT_TYPES = [
  { value: "ngo" as const, label: "NGO", icon: Building2 },
  { value: "individual" as const, label: "Individual", icon: User },
  { value: "volunteer" as const, label: "Volunteer", icon: Users },
];

export function AuthForm({ type }: AuthFormProps) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    role: "donor" as UserRole,
    organizationType: "restaurant" as OrganizationType,
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (type === "signup") {
        if (formData.password.length < 6) {
          throw new Error("Password must be at least 6 characters long");
        }

        const { error: signUpError, data } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              name: formData.name,
              role: formData.role,
              organization_type: formData.organizationType,
            },
          },
        });

        if (signUpError) {
          console.error("Full signup error:", signUpError);
          if (signUpError.message.includes("already registered")) {
            throw new Error(
              "This email is already registered. Please sign in instead."
            );
          }
          throw signUpError;
        }

        if (data?.user && !data.session) {
          navigate("/signin", {
            state: {
              message:
                "Please check your email to confirm your account before signing in.",
            },
          });
        } else {
          navigate("/signin", {
            state: { message: "Account created successfully! Please sign in." },
          });
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (signInError) {
          if (signInError.message === "Invalid login credentials") {
            throw new Error("Invalid email or password. Please try again.");
          }
          throw signInError;
        }

        navigate("/");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  const organizationTypes =
    formData.role === "donor" ? DONOR_TYPES : RECIPIENT_TYPES;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {type === "signin"
            ? "Sign in to your account"
            : "Create your account"}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          {type === "signin" ? (
            <>
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-medium text-green-600 hover:text-green-500"
              >
                Sign up
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link
                to="/signin"
                className="font-medium text-green-600 hover:text-green-500"
              >
                Sign in
              </Link>
            </>
          )}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {message && (
            <div className="mb-4 rounded-md bg-green-50 p-4">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-green-400" />
                <p className="ml-3 text-sm font-medium text-green-800">
                  {message}
                </p>
              </div>
            </div>
          )}

          {type === "signup" && (
            <div className="mb-6">
              <div className="flex rounded-md shadow-sm">
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      role: "donor",
                      organizationType: "restaurant",
                    }))
                  }
                  className={`relative flex-1 py-2 px-4 text-sm font-medium rounded-l-md focus:outline-none transition-colors ${
                    formData.role === "donor"
                      ? "bg-green-600 text-white"
                      : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                  }`}
                >
                  Donor
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      role: "recipient",
                      organizationType: "ngo",
                    }))
                  }
                  className={`relative flex-1 py-2 px-4 text-sm font-medium rounded-r-md focus:outline-none transition-colors ${
                    formData.role === "recipient"
                      ? "bg-green-600 text-white"
                      : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                  }`}
                >
                  Recipient
                </button>
              </div>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {type === "signup" && (
              <>
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {formData.role === "donor"
                      ? "Donor Type"
                      : "Recipient Type"}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {organizationTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              organizationType: type.value,
                            }))
                          }
                          className={`flex items-center justify-center px-3 py-2 border rounded-md text-sm font-medium focus:outline-none transition-colors ${
                            formData.organizationType === type.value
                              ? "border-green-600 bg-green-50 text-green-600"
                              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <Icon className="h-4 w-4 mr-2" />
                          {type.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={
                  type === "signup" ? "new-password" : "current-password"
                }
                required
                value={formData.password}
                onChange={handleInputChange}
                className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500"
                placeholder={
                  type === "signup"
                    ? "At least 6 characters"
                    : "Enter your password"
                }
              />
            </div>

            {error && (
              <div className="rounded-md bg-red-50 p-4">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading
                ? "Processing..."
                : type === "signin"
                ? "Sign in"
                : "Sign up"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
