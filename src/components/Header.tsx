import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Utensils } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

interface UserProfile {
  name: string;
  email: string;
  role: "donor" | "recipient";
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!user) {
        setUserProfile(null);
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("name, email, role")
        .eq("id", user.id)
        .single<{ name: string | null; email: string; role: string }>();

      if (profile) {
        setUserProfile({
          name: profile.name || "User",
          email: profile.email || "",
          role: profile.role as "donor" | "recipient",
        });
      }
    };

    fetchUserProfile();
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="w-full py-6 flex items-center justify-between border-b border-green-500 lg:border-none">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Utensils className="h-8 w-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">
                MealMatch
              </span>
            </Link>
          </div>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {user && userProfile?.role === "donor" && (
              <Link
                to="/my-donations"
                className="text-base font-medium text-gray-700 hover:text-green-600"
              >
                My Donations
              </Link>
            )}
            {user && userProfile?.role === "recipient" && (
              <Link
                to="/claimed"
                className="text-base font-medium text-gray-700 hover:text-green-600"
              >
                My Claims
              </Link>
            )}
            {user && userProfile ? (
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">
                    {userProfile.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {userProfile.email}
                  </div>
                </div>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    userProfile.role === "donor"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {userProfile.role === "donor" ? "Donor" : "Recipient"}
                </span>
                <button
                  onClick={handleSignOut}
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/signin"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              type="button"
              className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="pt-2 pb-3 space-y-1">
              {user && userProfile && (
                <div className="px-3 py-2 border-b border-gray-200 mb-2">
                  <div className="text-sm font-medium text-gray-900">
                    {userProfile.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {userProfile.email}
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium mt-1 ${
                      userProfile.role === "donor"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {userProfile.role === "donor" ? "Donor" : "Recipient"}
                  </span>
                </div>
              )}
              {user && userProfile?.role === "donor" && (
                <Link
                  to="/my-donations"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Donations
                </Link>
              )}
              {user && userProfile?.role === "recipient" && (
                <Link
                  to="/claimed"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Claims
                </Link>
              )}
              {user ? (
                <button
                  onClick={handleSignOut}
                  className="w-full text-left block px-3 py-2 rounded-md text-base font-medium bg-green-600 text-white hover:bg-green-700"
                >
                  Sign Out
                </button>
              ) : (
                <Link
                  to="/signin"
                  className="w-full text-left block px-3 py-2 rounded-md text-base font-medium bg-green-600 text-white hover:bg-green-700"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
