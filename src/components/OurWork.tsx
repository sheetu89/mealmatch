import { Heart, Leaf, Users, Scale } from "lucide-react";

export function OurWork() {
  return (
    <section id="our-work" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Impact</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            At MealMatch, we're committed to reducing food waste and helping
            those in need. Here's how we're making a difference in our
            community.
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <Scale className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-3xl font-bold text-gray-900">25,000kg</h3>
            <p className="text-gray-600">Food Saved</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <Users className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-3xl font-bold text-gray-900">15,000+</h3>
            <p className="text-gray-600">People Fed</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <Heart className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-3xl font-bold text-gray-900">500+</h3>
            <p className="text-gray-600">Active Donors</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <Leaf className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-3xl font-bold text-gray-900">75t</h3>
            <p className="text-gray-600">CO₂ Reduced</p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <div className="prose max-w-none text-gray-600">
            <p className="mb-4">
              MealMatch was founded with a simple yet powerful mission: to
              create a bridge between food surplus and food scarcity. We believe
              that no food should go to waste while people go hungry.
            </p>
            <p className="mb-4">
              Through our platform, we connect generous food donors with
              individuals and organizations in need, creating a sustainable
              ecosystem of food sharing that benefits our community and the
              environment.
            </p>
            <p>
              Every donation made through MealMatch not only helps feed someone
              in need but also contributes to reducing food waste and its
              environmental impact. Together, we're building a more sustainable
              and caring community.
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            How It Works
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Donate Food
              </h3>
              <p className="text-gray-600">
                Restaurants, cafes, and individuals can easily donate their
                surplus food through our platform.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Connect
              </h3>
              <p className="text-gray-600">
                We connect donors with nearby recipients who can benefit from
                the food donation.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Make an Impact
              </h3>
              <p className="text-gray-600">
                Together, we reduce food waste, help those in need, and create a
                more sustainable community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
