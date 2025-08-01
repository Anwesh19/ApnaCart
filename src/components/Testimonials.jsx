import React from 'react';
import bgPattern from '../assets/bg-veg.jpg'; // your vegetable-themed pattern

const testimonials = [
  {
    name: 'Anjali M.',
    feedback: 'I stopped going to the market. The veggies are always fresh and perfectly portioned!',
  },
  {
    name: 'Ramesh K.',
    feedback: 'ApnaCart is a lifesaver for working parents like us. Easy, fresh, and affordable.',
  },
  {
    name: 'Nidhi S.',
    feedback: 'The quality is amazing and I love that I’m supporting local farmers.',
  },
];

const Testimonials = () => {
  return (
    <section
      className="py-20 bg-green-50 bg-fixed bg-cover bg-center"
      style={{ backgroundImage: `url(${bgPattern})` }}
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-emerald-950 mb-10">What Our Customers Say</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-100 p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300"
            >
              <p className="text-gray-800 italic mb-4">“{t.feedback}”</p>
              <p className="text-emerald-800 font-semibold">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
