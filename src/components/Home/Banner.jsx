import React from "react";
import mobile from '../../../public/hero copy.png'
import Image from "next/image";

const Banner = () => {
  return (
    <div className="min-h-[80vh] ">
      <div className="text-center pt-10">
        <h2 className="font-bold text-5xl mb-5">
          We Build <br /> <span className="text-purple-500">Productive</span>{" "}
          Apps
        </h2>
        <p className="font-semibold text-gray-500 ">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>
        <div className="mt-10">
          <button className="btn mr-5 ">Play Store</button>
          <button className="btn ">Play Store</button>
        </div>
        <div className="flex justify-center mt-10">
         <Image alt="imge mobile " src={mobile} ></Image>
        </div>
      </div>
    </div>
  );
};

export default Banner;
