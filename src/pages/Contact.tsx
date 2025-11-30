import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    requirement: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const { error } = await supabase.from('requirements').insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          requirement: formData.requirement,
        },
      ]);

      if (error) throw error;

      setSubmitMessage('Thank you! Your requirement has been submitted successfully.');
      setFormData({ name: '', email: '', phone: '', requirement: '' });
    } catch (error) {
      console.error('Error submitting requirement:', error);
      setSubmitMessage('Sorry, there was an error submitting your requirement. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600">
            Get in touch with us for your machinery requirements
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Submit Your Requirement
          </h2>
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Your phone number"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="requirement" className="block text-sm font-semibold text-gray-700 mb-2">
                Your Requirement *
              </label>
              <textarea
                id="requirement"
                name="requirement"
                value={formData.requirement}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                placeholder="Please describe your machinery requirements..."
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-red-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="mr-2" size={20} />
              {isSubmitting ? 'Submitting...' : 'Submit Requirement'}
            </button>
            {submitMessage && (
              <p
                className={`mt-4 text-center font-medium ${
                  submitMessage.includes('error') ? 'text-red-600' : 'text-green-600'
                }`}
              >
                {submitMessage}
              </p>
            )}
          </form>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-red-100 rounded-full p-3 mr-4">
                  <Phone className="text-red-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Phone</h3>
                  <a href="tel:9789472226" className="text-gray-600 hover:text-red-600 text-lg">
                    9789472226
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-red-100 rounded-full p-3 mr-4">
                  <Mail className="text-red-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Email</h3>
                  <a
                    href="mailto:aravindmachinery@gmail.com"
                    className="text-gray-600 hover:text-red-600 text-lg"
                  >
                    aravindmachinery@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-red-100 rounded-full p-3 mr-4">
                  <MapPin className="text-red-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Location</h3>
                  <a
                    href="https://maps.app.goo.gl/rdTJ79wXqqFNJkMa6?g_st=ipc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-red-600 text-lg"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.2!2d77.0!3d11.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAwJzAwLjAiTiA3N8KwMDAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Aravind Machinery Location"
            ></iframe>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl shadow-lg p-8 lg:p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-red-100 mb-6 max-w-2xl mx-auto">
            Contact us today to discuss your machinery requirements and discover how we can help
            enhance your manufacturing capabilities.
          </p>
          <a
            href="tel:9789472226"
            className="inline-block bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Call Us Now
          </a>
        </div>
      </div>
    </div>
  );
}
