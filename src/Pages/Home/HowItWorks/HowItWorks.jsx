// src/components/HowItWorks.jsx
import React from "react";
import {
  FaBoxOpen,
  FaMoneyBillWave,
  FaStore,
  FaBuilding,
} from "react-icons/fa";

const BRAND = "#1E1E1E";

const HowItWorks = () => {
  const steps = [
    {
      icon: FaBoxOpen,
      title: "Booking Pick & Drop",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      icon: FaMoneyBillWave,
      title: "Cash On Delivery",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      icon: FaStore,
      title: "Delivery Hub",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      icon: FaBuilding,
      title: "Booking SME & Corporate",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
  ];

  return (
    <section className="bg-base-200 py-10">
      <div className="max-w-5xl mx-auto px-4">
        <h2
          className="text-4xl font-bold mb-8 text-center"
          style={{ color: BRAND }}
        >
          How it Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={i}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg 
                transition flex flex-col items-center text-center"
                style={{
                  color: BRAND,
                }} /* ensures text inherits the brand color */
              >
                <div className="mb-4">
                  <span
                    className="inline-flex items-center justify-center w-14 h-14 rounded-full"
                    style={{ background: "#F6F8F9" }}
                  >
                    <Icon
                      className="text-2xl"
                      style={{ color: BRAND }}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <h3
                  className="font-semibold text-lg mb-2"
                  style={{ color: BRAND }}
                >
                  {s.title}
                </h3>
                <p className="text-sm" style={{ color: BRAND }}>
                  {s.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
