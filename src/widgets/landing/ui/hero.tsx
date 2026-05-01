import { Container } from "@/shared/ui/container";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { FaArrowRight } from "react-icons/fa";

export const Hero = () => {
  return (
    <section className="bg-[#fcfeff] py-16 md:py-24">
      <Container className="flex flex-col items-center text-center">

        <Badge>
          Introducing Horizon AI Shadcn UI – Learn more <FaArrowRight className="inline ml-1" />
        </Badge>

        <h1 className="mt-6 font-bold text-navy-800 leading-tight
                       text-3xl sm:text-4xl md:text-5xl lg:text-6xl max-w-4xl">
          Trendiest open source <br className="hidden md:block" />
          React Admin Template
        </h1>

        <p className="mt-6 text-gray-500 max-w-2xl text-sm sm:text-base md:text-lg">
          Start building your dashboard with Horizon UI, the popular Free React
          Admin Templates provider for Chakra UI, NextJS, and Tailwind CSS!
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button className="w-full sm:w-auto">
            Download for Free <FaArrowRight className="inline ml-1" />
          </Button>
          <Button variant="secondary" className="w-full sm:w-auto">
            See live preview
          </Button>
        </div>
      </Container>
    </section>
  );
};