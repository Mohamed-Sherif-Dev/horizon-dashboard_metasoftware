"use client";

import Image from "next/image";

const brands = [
  { name: "Samsung", src: "/images/brands/samsung.png" },
  { name: "Microsoft", src: "/images/brands/microsoft.png" },
  { name: "Cal", src: "/images/brands/cal.png" },
  { name: "Cisco", src: "/images/brands/cisco.png" },
  { name: "Envato", src: "/images/brands/envato.png" },
  { name: "Infosys", src: "/images/brands/infosys.png" },
];

export const Brands = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-xs sm:text-sm tracking-widest text-gray-400 mb-10">
          JOIN 30,000+ DEVELOPERS & BUSINESSES THAT USE HORIZON UI
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center mb-12">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="opacity-60 hover:opacity-100 transition"
            >
              <Image
                src={brand.src}
                alt={brand.name}
                width={120}
                height={40}
                className="object-contain h-8 w-auto"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <div className="flex items-center gap-3 border border-red-200 text-red-500 px-4 py-2 rounded-xl text-sm bg-red-50">
            🏆
            <span>#3 Product of the Day</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="text-yellow-400 text-lg">★★★★★</span>
            <span className="font-semibold text-navy-800">4150+</span>
            <span className="text-gray-400">Total stars on Github repos</span>
          </div>
        </div>
      </div>
    </section>
  );
};
