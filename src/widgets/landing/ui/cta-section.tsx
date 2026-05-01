"use client";

import Image from "next/image";
import { Button } from "@/shared/ui/button";

export const CTASection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div
          className="
          rounded-3xl 
     bg-gradient-to-br 
            from-navy-900 
            to-brand-600 
            text-white 
          flex 
          flex-col 
          lg:flex-row 
          items-stretch
          shadow-card
        "
        >
          <div
            className="
            flex-1 
           
            p-8 md:p-12
            flex flex-col justify-between
          "
          >
            <div>
              <p className="text-sm text-brand-100 mb-3">
                SEE ALL YOUR DATA IN ONE PLACE
              </p>

              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
                Turn your data into a beautiful dashboard
              </h2>

              <p className="text-sm text-gray-200 max-w-md mb-6">
                The beauty of Horizon’s react templates is that you can give
                life to all of your data into a dashboard with a very modern UI.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button>Download for Free</Button>

                <Button
                  variant="secondary"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  See live preview
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              {[
                { num: "70+", label: "COMPONENTS" },
                { num: "06", label: "PAGE EXAMPLES" },
                { num: "02", label: "THEME MODES" },
                { num: "09", label: "TECHNOLOGIES" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white/10 rounded-xl p-4 backdrop-blur-sm"
                >
                  <p className="text-2xl font-bold">{item.num}</p>
                  <p className="text-xs text-gray-200">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 relative min-h-[400px]">
            <Image
              src="/images/icons/dashbord.png"
              alt="Dashboard"
              fill
              className="object-cover  w-auto"
            />

            <div className="absolute  bg-white/5" />
          </div>
        </div>
      </div>
    </section>
  );
};
