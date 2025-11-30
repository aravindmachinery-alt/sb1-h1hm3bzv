import { Factory, Award, Users, Wrench } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div
        className="relative min-h-screen bg-white"
        style={{
          backgroundImage: 'url(/WhatsApp Image 2025-11-28 at 13.33.26_5320e903.jpg)',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '40%',
          backgroundAttachment: 'fixed',
          opacity: 0.97,
        }}
      >
        <div className="absolute inset-0 bg-white/85"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Welcome to Aravind Machinery
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Your trusted partner for precision engineering machinery and solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Factory className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-3">
                Quality Machinery
              </h3>
              <p className="text-gray-600 text-center">
                Premium industrial machines for all your manufacturing needs
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Wrench className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-3">
                Expert Service
              </h3>
              <p className="text-gray-600 text-center">
                Professional maintenance and technical support services
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Award className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-3">
                Proven Excellence
              </h3>
              <p className="text-gray-600 text-center">
                Years of experience delivering reliable machinery solutions
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-3">
                Customer Focus
              </h3>
              <p className="text-gray-600 text-center">
                Dedicated to meeting your specific industrial requirements
              </p>
            </div>
          </div>

          <div className="mt-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Our Machinery Range
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                <h3 className="text-2xl font-bold text-red-600 mb-2">Lathe Machines</h3>
                <p className="text-gray-700">Precision turning and threading operations</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                <h3 className="text-2xl font-bold text-red-600 mb-2">Milling Machines</h3>
                <p className="text-gray-700">Accurate milling and drilling capabilities</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                <h3 className="text-2xl font-bold text-red-600 mb-2">Hydraulic Press</h3>
                <p className="text-gray-700">Heavy-duty pressing and forming solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
