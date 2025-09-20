
import React from "react";
import Marquee from "react-fast-marquee";

const brands = [
  { name: "Casio", logo: "/src/assets/brands/casio.png" },
  { name: "Amazon", logo: "/src/assets/brands/amazon.png" },
  { name: "Moonstar", logo: "/src/assets/brands/moonstar.png" },
  { name: "Start People", logo: "/src/assets/brands/start-people 1.png" },
  { name: "Start", logo: "/src/assets/brands/start.png" },
  { name: "Randstad", logo: "/src/assets/brands/randstad.png" },
];

const Brands = () => {
  return (
    <section className="bg-base-200 py-14 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-10" style={{ color: "#1E1E1E" }}>
We've helped thousands of sales teams </h2>
       

        <Marquee
          pauseOnHover={true}
          gradient={false}
          speed={40} 
          className="flex items-center gap-12"
        >
          {brands.map((brand, i) => (
            <div
              key={i}
              className="flex items-center justify-center mx-8"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-6 object-contain gap-x-4 transition"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Brands;
