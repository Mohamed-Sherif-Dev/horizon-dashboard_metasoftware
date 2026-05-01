"use client";

import Image from "next/image";

export const DashboardPreview = () => {
  return (
    <section className="bg-brand-50 py-16 md:py-24">
      <div className="text-center mb-12 px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy-800">
          Powerful Dashboard UI
        </h2>
        <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-sm sm:text-base">
          Explore beautifully crafted admin dashboards designed for modern SaaS
          applications.
        </p>
      </div>

      <div className="relative">
        <div className="w-full">
          <Image
            src="/images/bg-hero-free.d29c3088756c14760569.png"
            alt="Main Dashboard"
            width={1600}
            height={900}
            priority
            className="w-full h-auto"
          />
        </div>

        <div
          className="
          absolute 
          left-1/2 
          -translate-x-1/2 
          bottom-[-80px]
          w-[90%] 
          md:w-[80%] 
          lg:w-[70%]
          rounded-2xl 
          overflow-hidden 
          shadow-card
        "
        >
          <Image
            src="/images/main-hero-image.de6ee7597e6b5ae02678.png"
            alt="Overlay Dashboard"
            width={1200}
            height={700}
            className="w-full h-auto"
          />
        </div>
      </div>
      <div className="h-[120px]" />
    </section>
  );
};
