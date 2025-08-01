import React from 'react';
import { ReactTyped } from 'react-typed';
import cart1 from '../assets/lp2.png'; // your image (612x408)

const Home = () => {
  return (
    <section className="bg-gradient-to-r from-green-50 via-white to-green-100 py-40">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">
        {/* Left Content */}
        <div className="text-left max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 leading-tight">
            Skip the Market Runs —
            <br />
            <span className="text-myGreen">
              <ReactTyped
                strings={[
                  'We Bring Fresh Veggies to Your Doorstep.',
                  'Choose 4.5kg or 7kg Carts.',
                  'Eat Fresh, Save Time.'
                ]}
                typeSpeed={60}
                backSpeed={40}
                loop
              />
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-700">
            We deliver farm-fresh, handpicked vegetables in ready-to-use carts
            every week. Pick your size and relax!
          </p>

          <div className="mt-8">
            <a
              href="https://wa.me/919100018181"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-myGreen text-white px-6 py-3 rounded-full mr-4 hover:bg-green-700 transition">
                Pick Your Cart
              </button>
            </a>
            <button className="border border-myGreen text-myGreen px-6 py-3 rounded-full hover:bg-myGreen hover:text-white transition">
              See How It Works
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="mt-12 md:mt-0 md:ml-10 w-full md:w-[50%] flex justify-center">
          <img
            src={cart1}
            alt="Vegetable Basket"
            className="w-[90%] max-w-[612px] animate-float"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
