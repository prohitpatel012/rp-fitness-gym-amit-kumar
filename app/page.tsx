
import Accessories from "@/components/Accessories";
import GymInfoBento from "@/components/GymInfoBento";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
     <GymInfoBento />
     <Hero />
     <Pricing />
     <Accessories />
    </div>
  );
}
