// FAQ.jsx
import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What are the available cart options?",
    answer: "We currently offer two cart sizes: Small Cart – 4.5 kg (ideal for 2–3 people), Big Cart – 7.5 kg (ideal for families of 4–5)",
  },
  {
    question: "Is there a subscription model available?",
    answer: "Yes! You can choose a weekly or bi-weekly subscription so you never run out of veggies. Subscriptions can be paused or canceled anytime.",
  },
  {
    question: "What kind of vegetables do you deliver?",
    answer: "We deliver a seasonal mix of fresh, locally sourced vegetables like tomatoes, potatoes, onions, greens, gourds, roots, and more—rotated weekly to offer variety and nutrition.",
  },
  {
    question: "Do you deliver in my area?",
    answer: "We currently deliver in Manikonda, Gachibowli and Tolichowki",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept UPI and cash on delivery.",
  },

];

 const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-300 py-4">
              <button
                className="w-full flex justify-between items-center text-left text-gray-800 font-medium text-lg"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-gray-800" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-800" />
                )}
              </button>

              {openIndex === index && (
                <div className="mt-2 text-gray-600 transition-all duration-300 ease-in-out">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Faq;
