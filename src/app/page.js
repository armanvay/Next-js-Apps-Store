import Banner from "@/components/Home/Banner";
import Stats from "@/components/Home/Stats";
import Trending from "@/components/Home/Trending";
import Image from "next/image";

export default function Home() {
  return (
  <div>
   <Banner></Banner>
   <Stats></Stats>
   <Trending></Trending>
  </div>
  );
}
