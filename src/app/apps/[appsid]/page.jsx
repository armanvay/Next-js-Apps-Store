import InstallToggeFutton from '@/components/appsButton/InstallToggeFutton';
import Image from 'next/image';
import React from 'react';

export const metadata = {
  title: "Apps Detisl",
  description: "Detisl  app",
};

const appsPromise = async () => {
  const res = await fetch("http://localhost:3000/data.json");
  const data = await res.json();
  return data;
};


const AppsDetislPage= async({params}) => {
  const { appsid } = await params;
  console.log("params", appsid);

  const apps = await appsPromise();
  // console.log(apps)
  const acceptedApps = apps.find((app) => app.id === Number(appsid));
  // console.log(acceptedApps);
  const { image, title, companyName, downloads, ratingAvg, reviews, size } = acceptedApps;
  return (
    <div>
      <div className="container mx-auto border border-dashed border-sky-400 bg-gray-100 p-6 rounded-2xl shadow-md mt-20">
        <div className="flex items-center gap-8">
          <div className="w-40 h-40 flex items-center justify-center">
            <Image
              width={50}
              height={50}
              src={image}
              alt={title}
              className="w-32 h-32 object-cover rounded-2xl"
            />
          </div>

          <div className="flex-1">
            <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
            <p className="text-gray-500 mt-1">
              Developed by{" "}
              <span className="text-purple-600 font-semibold">
                {companyName}
              </span>
            </p>

            <div className="border-t my-5"></div>

            <div className="grid grid-cols-3 gap-8 mb-6">
              <div>
                <p className="text-sm text-gray-500">Downloads</p>
                <h3 className="text-4xl font-bold">{downloads}</h3>
              </div>
              <div>
                <p className="text-sm text-gray-500">Average Ratings</p>
                <h3 className="text-4xl font-bold">{ratingAvg}</h3>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Reviews</p>
                <h3 className="text-4xl font-bold">{reviews}</h3>
              </div>
            </div>

            {/* btn  */}
            <InstallToggeFutton
              acceptedApps={acceptedApps}
              size={size}
            ></InstallToggeFutton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppsDetislPage
;