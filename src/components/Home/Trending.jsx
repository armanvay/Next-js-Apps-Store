// import React, { useEffect, useState } from 'react';

import { HashLoader } from "react-spinners";

import Link from "next/link";

import AppsCard from "../Ui/AppsCard";


const appsPromise = async () => {
  const res = await fetch("http://localhost:3000/data.json");
  const data = await res.json();
  return data;
};


const Trending =async () => {


const apps =await appsPromise()



  return (
    <div className="container mx-auto">
      <div className="text-center">
        <h2 className="font-bold text-4xl "> Trending Apps</h2>
        <p className="text-gray-500">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptas,
          quod!
        </p>
        <p className="font-bold">Total Apps :{apps.length}</p>
      </div>
      {/* {loading ? (
        <div className="flex justify-center mt-20 items-center">
          <HashLoader color="#ad46ff" />
        </div>
      ) : ( */}
        <div className="grid md:grid-cols-4 gap-5 container mx-auto my-20 cursor-pointer">
          {apps.slice(0, 9).map((app, i) => {
            return <AppsCard app={app} key={i}></AppsCard>;
          })}
        </div>
      {/* )} */}
      <div className="flex justify-center mt-4">
        <Link href={"/apps"}>
          <button className="btn bg-purple-500 font-bold text-purple-100">
            All View
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Trending;
