
import Accessories from "@/components/Accessories";
import GymInfoBento from "@/components/GymInfoBento";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <Header />
     <GymInfoBento />
     <Hero />
     <Pricing />
     <Accessories />
    </div>
  );
}
