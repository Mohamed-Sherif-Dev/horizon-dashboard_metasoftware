"use client";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

type Template = {
  title: string;
  desc: string;
  image: string[];
};

const templates: Template[] = [
  {
    title: "Chakra UI + React + TS",
    desc: "Create your free React admin with Chakra UI and Typescript",
    image: [
      "/images/lango/chakra-logo.png",
      "/images/lango/plas.png",
      "/images/lango/react-log.png",
      "/images/lango/plas.png",
      "/images/lango/typescript-logo.png",
    ],
  },
  {
    title: "Chakra UI + React + JS",
    desc: "Create your free React admin with Chakra UI and Javascript",
    image: [
      "/images/lango/chakra-logo.png",
      "/images/lango/plas.png",
      "/images/lango/react-log.png",
      "/images/lango/plas.png",
      "/images/lango/javascript-logo.png",
    ],
  },
  {
    title: "Chakra UI + React + NextJS",
    desc: "Create your free React admin with Chakra UI and NextJS",
    image: [
      "/images/lango/chakra-logo.png",
        "/images/lango/plas.png",
      "/images/lango/react-log.png",
      "/images/lango/plas.png",
      "/images/lango/nextjs-logo.png",
    ],
  },
  {
    title: "Tailwind CSS + React + TS",
    desc: "Create your free React admin with Tailwind CSS and Typescript",
    image: [
      "/images/lango/tailwindcss-logo.png",
      "/images/lango/plas.png",
      "/images/lango/react-log.png",
      "/images/lango/plas.png",
      "/images/lango/typescript-logo.png",
    ],
  },
  {
    title: "Tailwind CSS + React + JS",
    desc: "Create your free React admin with Tailwind CSS and Javascript",
    image: [
      "/images/lango/tailwindcss-logo.png",
        "/images/lango/plas.png",
      "/images/lango/react-log.png",
      "/images/lango/plas.png",
      "/images/lango/javascript-logo.png",
    ],
  },
  {
    title: "Tailwind CSS + React + NextJS",
    desc: "Create your free React admin with Tailwind CSS and NextJS",
    image: [
      "/images/lango/tailwindcss-logo.png",
        "/images/lango/plas.png",
      "/images/lango/react-log.png",
      "/images/lango/plas.png",
      "/images/lango/nextjs-logo.png",
    ],
  },
  {
    title: "NodeJS API",
    desc: "Create your free React full stack app with Horizon and NodeJS API",
    image: ["/images/lango/nodejs-logo.png"],
  },
  {
    title: "Django API",
    desc: "Create your free React full stack app with Horizon and Django API",
    image: ["/images/lango/django-logo.png"],
  },
  {
    title: "Flask API",
    desc: "Create your free React full stack app with Horizon and Flask API",
    image: ["/images/lango/flask-logo.png"],
  },
];

export const Templates = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest text-brand-500 mb-3">
            CHOOSE YOUR TRENDY REACT TEMPLATE
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy-800">
            Get started with React and your favorite <br />
            programming language/design library
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Choose Horizon UI, the most beautiful React web app template, and
            integrate it with your favorite frameworks!
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center justify-center gap-2 mb-4 ">
                {item.image.map((icon, index) => (
                  <div
                    key={index}
                    className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg"
                  >
                    <Image src={icon} alt="icon" width={60} height={60} />
                  </div>
                ))}
              </div>

              <h3 className="font-semibold text-navy-800 mb-2">{item.title}</h3>

              <p className="text-sm text-gray-500 mb-4">{item.desc}</p>

              <button className="text-sm text-black bg-white font-medium  py-4 px-6 border border-gray-200 rounded-full hover:bg-[#6f4df7]  hover:text-brand-50 transition">
                Download for Free <FaArrowRight className="inline ml-2" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Templates;
