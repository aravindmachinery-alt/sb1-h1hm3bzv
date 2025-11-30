import { Target, Users, Lightbulb, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Aravind Machinery
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner in industrial machinery solutions
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Aravind Machinery has been a cornerstone in the industrial machinery sector,
                providing high-quality equipment and exceptional service to manufacturers and
                industrial facilities across the region.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Under the leadership of <span className="font-bold text-red-600">Loganathan</span>,
                our company has built a reputation for reliability, expertise, and customer
                satisfaction. We understand the critical role that machinery plays in
                manufacturing operations, and we are committed to delivering solutions that
                enhance productivity and efficiency.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our extensive inventory includes lathe machines, milling machines, hydraulic
                presses, and power presses, all carefully selected to meet the demanding needs
                of modern manufacturing.
              </p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-gray-100 rounded-lg p-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-red-600 rounded-full p-3 mr-4">
                    <Target className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
                    <p className="text-gray-700">
                      To provide reliable, high-quality machinery that empowers manufacturers
                      to achieve their production goals with precision and efficiency.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-red-600 rounded-full p-3 mr-4">
                    <Lightbulb className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
                    <p className="text-gray-700">
                      To be the leading provider of industrial machinery solutions, known for
                      excellence, innovation, and unwavering commitment to customer success.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Award className="text-red-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Assured</h3>
            <p className="text-gray-600">
              Every machine is carefully inspected to ensure optimal performance
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Users className="text-red-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Team</h3>
            <p className="text-gray-600">
              Experienced professionals dedicated to your success
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Target className="text-red-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Customer Focus</h3>
            <p className="text-gray-600">
              Your requirements are our top priority
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Lightbulb className="text-red-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Innovation</h3>
            <p className="text-gray-600">
              Modern solutions for evolving industrial needs
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl shadow-lg p-8 lg:p-12 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Aravind Machinery?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div>
                <h3 className="text-xl font-bold mb-3">Extensive Experience</h3>
                <p className="text-red-100">
                  Years of industry expertise ensuring you receive knowledgeable guidance
                  and reliable solutions.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Quality Equipment</h3>
                <p className="text-red-100">
                  Premium machinery from trusted manufacturers, built to withstand demanding
                  industrial environments.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Dedicated Support</h3>
                <p className="text-red-100">
                  Comprehensive service and maintenance support to keep your operations
                  running smoothly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
