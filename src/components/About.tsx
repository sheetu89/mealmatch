export function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            About MealMatch
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            MealMatch was founded with a simple yet powerful mission: to create
            a bridge between food surplus and food scarcity. We believe that no
            food should go to waste while people go hungry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h3>
            <p className="text-gray-600 mb-4">
              Through our platform, we connect generous food donors with
              individuals and organizations in need, creating a sustainable
              ecosystem of food sharing that benefits our community and the
              environment.
            </p>
            <p className="text-gray-600 mb-4">
              Every donation made through MealMatch not only helps feed someone
              in need but also contributes to reducing food waste and its
              environmental impact. Together, we're building a more sustainable
              and caring community.
            </p>
            <p className="text-gray-600">
              Join us in our mission to eliminate food waste and hunger, one
              meal at a time.
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Our Values
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-green-600 flex items-center justify-center text-white text-sm mr-3 mt-0.5">
                  ✓
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Sustainability
                  </h4>
                  <p className="text-gray-600">
                    Reducing food waste for a better planet
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-green-600 flex items-center justify-center text-white text-sm mr-3 mt-0.5">
                  ✓
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900">Community</h4>
                  <p className="text-gray-600">
                    Building connections that matter
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-green-600 flex items-center justify-center text-white text-sm mr-3 mt-0.5">
                  ✓
                </span>
                <div>
                  <h4 className="font-semibold text-gray-900">Compassion</h4>
                  <p className="text-gray-600">Caring for those in need</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
