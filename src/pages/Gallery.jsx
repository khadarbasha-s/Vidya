import React from 'react';
import Seo from '../components/Seo';

const Gallery = () => {
  const images = [
    'https://images.unsplash.com/photo-1773212902284-9ee79cc66efc',
    'https://images.unsplash.com/photo-1773212902287-94f6df597e6d',
    'https://images.unsplash.com/photo-1714976694543-e32de3f43d73',
    'https://images.unsplash.com/photo-1611596825222-dba035a86416',
    'https://images.unsplash.com/photo-1454793147212-9e7e57e89a4f',
    'https://images.unsplash.com/photo-1763510499721-9d02fb132b9e',
    'https://images.unsplash.com/photo-1654163601023-88f6ba22b2c7',
    'https://images.unsplash.com/photo-1487637419635-a2a471ff5c7b',
    'https://images.unsplash.com/photo-1758691461935-202e2ef6b69f'
  ];

  return (
    <div className="min-h-screen">
      <Seo title="Gallery" description="Photos from Vidya Overseas — student success stories, events, and life at our study abroad consultancy." />
      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Success Stories</h2>
            <p className="text-xl text-gray-600">
              Witness the joy of students who achieved their dreams with Vidya
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 aspect-square"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6">
                    <p className="text-white font-semibold">Success Story {index + 1}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">3000+</div>
              <p className="text-gray-600">Happy Students</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-gray-600">Success Rate</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-600">University Partners</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-600 mb-2">11+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Want to Be Part of Our Success Stories?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Start your study abroad journey with Vidya today
          </p>
          <a
            href="/contact"
            className="bg-pink-600 hover:bg-pink-700 text-white px-12 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:scale-105 inline-block"
          >
            GET STARTED
          </a>
        </div>
      </section>
    </div>
  );
};

export default Gallery;