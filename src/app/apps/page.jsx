

import AppsCard from "@/components/Ui/AppsCard";
import React from "react";



const appsPromise = async ()=>{
    const res = await fetch("http://localhost:3000/data.json");
    const data =await res.json()
    return data
}

const AppsPage = async () => {
const apps = await appsPromise()
  return (
    <div>
      <div className="text-center">
        <h2 className="font-bold text-4xl ">
          {" "}
          All <span className="text-purple-500">Apps</span>
        </h2>
        <p className="text-gray-500">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptas,
          quod!
        </p>
      </div>
      {/* {loading ? (
        <div className="flex justify-center mt-20 items-center">
          <HashLoader color="#ad46ff" />
        </div>
      ) : ( */}
        <div className="grid md:grid-cols-4 gap-5 container mx-auto my-20">
          {apps.map((app, i) => {
            return <AppsCard app={app} key={i}></AppsCard>;
          })}
        </div>
      {/* )} */}
    </div>
  );
};

export default AppsPage;
