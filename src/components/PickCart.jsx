import React from 'react';
import bgCardImage from '../assets/cart.jpg';
import { motion } from 'framer-motion';

const steps = [
  {
    id: 1,
    title: 'Join Us on WhatsApp',
    description: 'Welcome to ApnaCart - your local mandi on WhatsApp!'
  },
  {
    id: 2,
    title: 'Choose Your Vegetables',
    description: 'Pick from 30+ fresh vegetables listed in our WhatsApp catalog.'
  },
  {
    id: 3,
    title: 'Select Your Cart Size',
    description: 'Small Cart (4.5kg) – Max 18 items | Medium Cart (7kg) – Max 28 items.'
  },
  {
    id: 4,
    title: 'Place Your Order',
    description: 'Click “View Cart” and send us your order to get it delivered.'
  },
];

const PickCart = () => {
  return (
    <>
      {/* How it Works Section */}
      <section className="bg-green-100 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-myGreen mb-12">
            How to Place Your Weekly Order on ApnaCart?
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 }}
                className="flex flex-col items-center text-center max-w-[220px]"
              >
                <div className="w-16 h-16 flex items-center justify-center bg-myGreen text-white rounded-full text-xl font-bold shadow-lg mb-4">
                  {step.id}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-[#2b2b2b]">{step.title}</h3>
                <p className="text-sm text-[#4b4b4b]">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pick Your Cart Section */}
      <section className="py-20 ">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center text-green-900 mb-12">
            Pick Your Cart
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Small Cart */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative rounded-2xl overflow-hidden shadow-xl group transition-all duration-300 h-[400px] flex items-end"
              style={{
                backgroundImage: `url(${bgCardImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center left',
              }}
            >
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition" />
              <div className="relative z-10 p-8 text-white w-full">
                <h3 className="text-3xl font-semibold mb-2">Small Cart (4.5kg)</h3>
                <p className="text-sm mb-1">Perfect for 2–3 members</p>
                <p className="text-sm mb-3">Choose your favorite vegetables</p>
                <div className="text-xl font-bold">₹349</div>
              </div>
            </motion.div>

            {/* Medium Cart */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative rounded-2xl overflow-hidden shadow-xl group transition-all duration-300 h-[400px] flex items-end"
              style={{
                backgroundImage: `url(${bgCardImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center right',
              }}
            >
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition" />
              <div className="relative z-10 p-8 text-white w-full">
                <h3 className="text-3xl font-semibold mb-2">Medium Cart (7kg)</h3>
                <p className="text-sm mb-1">Ideal for 4–5 members</p>
                <p className="text-sm mb-3">Choose your favorite vegetables</p>
                <div className="text-xl font-bold">₹559</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PickCart;
