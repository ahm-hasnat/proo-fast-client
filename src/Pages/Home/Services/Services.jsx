// src/components/Services.jsx
import React from "react";
import {
  FaTruck,
  FaGlobe,
  FaWarehouse,
  FaMoneyBillWave,
  FaBuilding,
  FaUndo,
} from "react-icons/fa";

const services = [
  {
    icon: FaTruck,
    title: "Express & Standard Delivery",
    description:
      "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
  },
  {
    icon: FaGlobe,
    title: "Nationwide Delivery",
    description:
      "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
  },
  {
    icon: FaWarehouse,
    title: "Fulfillment Solution",
    description:
      "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
  },
  {
    icon: FaMoneyBillWave,
    title: "Cash on Home Delivery",
    description:
      "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
  },
  {
    icon: FaBuilding,
    title: "Corporate Service / Contract In Logistics",
    description:
      "Customized corporate services which includes warehouse and inventory management support.",
  },
  {
    icon: FaUndo,
    title: "Parcel Return",
    description:
      "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
  },
];

const Services = () => {
  return (
    <section className="bg-[#0D3B34] py-14 max-w-6xl mx-auto rounded-lg my-10 px-10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6 text-white">Our Services</h2>
        <p className="text-gray-200 mb-10 max-w-2xl mx-auto text-sm">
          Enjoy fast, reliable parcel delivery with real-time tracking and less
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={i}
                className="rounded-2xl p-6 text-center transition shadow-md
                 cursor-pointer bg-white hover:bg-[#CAEB66] "
              >
                <div className="mb-4">
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#F6F8F9]">
                    <Icon className="text-2xl primary" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-2 primary">{s.title}</h3>
                <p className="text-sm leading-relaxed primary">{s.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
