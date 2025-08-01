import React from 'react';
import whyApna from '../assets/whyApna.jpg';

const About = () => {
  return (
    <div className="flex flex-col md:flex-row items-stretch bg-white rounded-xl shadow-lg max-w-6xl mx-auto my-24 overflow-hidden border border-emerald-200">
      
      {/* Left Image */}
      <div className="md:w-1/2">
        <img
          src={whyApna}
          alt="Why ApnaCart"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Content */}
      <div className="md:w-1/2 px-8 py-10 bg-green-50">
        <h2 className="text-3xl font-bold text-emerald-800 mb-6">Why ApnaCart?</h2>
        
        <p className="text-gray-700 mb-6 leading-relaxed">
            ApnaCart makes your veggie shopping effortless. With fresh produce delivered straight from farms to your doorstep, you save time, eat better, and support local farmers — all in one simple weekly plan.
            </p>
        <ul className="space-y-4 text-emerald-900 text-base font-medium leading-relaxed">
            <li>🕒 <strong>Save time — </strong>skip long queues and market chaos.</li>
            <li>🌿 <strong>Farm fresh</strong> — picked in the morning, at your door by evening.</li>
            <li>🚫 <strong>No cold storage</strong> — no lifeless or old veggies.</li>
            <li>🧑‍🌾 <strong>Support farmers</strong> — every cart empowers a local grower.</li>
            <li>💰 <strong>No price shocks</strong> — clear weekly plans, no surprises.</li>
            <li>🎁 <strong>Perfect portions</strong> — no waste, just fresh use-ready packs.</li>
        </ul>

      </div>
    </div>
  );
};

export default About;
