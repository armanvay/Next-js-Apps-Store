

import React from "react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import Mynavlink from "./Mynavlink";

const Navbar = () => {
 

  return (
    <div className="bg-white shadow">
      <nav className="flex flex-wrap justify-between items-center container mx-auto py-2">
        <Image src="/image.png" alt="logo" height={36} width={36} />
        {/* this is client componnet   */}
        <Mynavlink></Mynavlink>
        <button className="btn max-sm:hidden bg-purple-400 rounded-2xl cursor-pointer font-bold px-4 py-2 flex items-center gap-2 hover:bg-purple-500 transition-all duration-300">
          <FaGithub className="size-4" />
          Contribute
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
