import { Wrench, CheckCircle } from 'lucide-react';

export default function Machines() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Machinery
          </h1>
          <p className="text-xl text-gray-600">
            High-quality industrial machines for precision manufacturing
          </p>
        </div>

        <div className="space-y-16">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center mb-6">
                  <Wrench className="text-red-600 mr-3" size={36} />
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Lathe Machine
                  </h2>
                </div>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Heavy-duty lathe machine designed for precision turning operations, ideal for
                  manufacturing cylindrical components with exceptional accuracy and finish.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Make</p>
                      <p className="text-gray-600">Sharp (Rajkot)</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Centre Height</p>
                      <p className="text-gray-600">20 inches</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Length</p>
                      <p className="text-gray-600">16 feet</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Bed Width</p>
                      <p className="text-gray-600">20 inches</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Bore</p>
                      <p className="text-gray-600">130 mm</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Chuck</p>
                      <p className="text-gray-600">Union 12 inches</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Lead Screw Pitch</p>
                      <p className="text-gray-600">2 T.P.I</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 space-y-2">
                  <p className="text-gray-700"><span className="font-semibold">Features:</span> V-Rope Bush Bearings, Semi Norton Gearbox</p>
                  <p className="text-gray-700"><span className="font-semibold">Accessories:</span> Steady Rest, Follow Rest, Face Plate, Gear Wheels</p>
                </div>
              </div>
              <div className="h-96 lg:h-auto">
                <img
                  src="/WhatsApp Image 2025-11-28 at 13.45.25_0ce2232e.jpg"
                  alt="Lathe Machine"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="order-2 lg:order-1 h-96 lg:h-auto">
                <img
                  src="/WhatsApp Image 2025-11-28 at 14.02.36_75495aa6.jpg"
                  alt="Milling Machine"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 lg:order-2 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center mb-6">
                  <Wrench className="text-red-600 mr-3" size={36} />
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Milling Machine
                  </h2>
                </div>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Versatile milling machine capable of performing a wide range of operations including
                  drilling, boring, and cutting. Perfect for creating complex shapes and precise components
                  with smooth surface finishes.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">Multiple speed settings for various materials</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">Precision spindle for accurate machining</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">Robust construction for heavy-duty operations</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">Manual controls for precise adjustments</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">Suitable for both horizontal and vertical milling</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center mb-6">
                  <Wrench className="text-red-600 mr-3" size={36} />
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Hydraulic Press 150 Ton
                  </h2>
                </div>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Industrial-grade hydraulic press with 150-ton capacity, designed for heavy-duty metal
                  forming, stamping, and pressing operations. Reliable performance for demanding manufacturing
                  applications.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Capacity</p>
                      <p className="text-gray-600">150 Ton</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Motor</p>
                      <p className="text-gray-600">10 HP</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Stroke Length</p>
                      <p className="text-gray-600">650 mm</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Table Size</p>
                      <p className="text-gray-600">800 x 700 mm</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Daylight Height</p>
                      <p className="text-gray-600">1400 mm</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-96 lg:h-auto">
                <img
                  src="/WhatsApp Image 2025-11-28 at 14.04.41_dbcb7f06.jpg"
                  alt="Hydraulic Press 150 Ton"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="order-2 lg:order-1 h-96 lg:h-auto">
                <img
                  src="/WhatsApp Image 2025-11-10 at 18.50.42_eabda5f9.jpg"
                  alt="Power Press 10 Ton"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 lg:order-2 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center mb-6">
                  <Wrench className="text-red-600 mr-3" size={36} />
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Power Press 10 Ton
                  </h2>
                </div>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Compact yet powerful 10-ton power press designed for precision stamping, punching,
                  and forming operations. Ideal for sheet metal work and component manufacturing with
                  consistent quality output.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">10-ton pressing capacity for medium-duty operations</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">Reliable mechanical operation</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">Safety features for operator protection</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">Efficient for batch production</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-700">Durable construction for long service life</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
