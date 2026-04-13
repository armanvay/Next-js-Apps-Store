
"use client";
import { IntalledAppsContext } from '@/ContextApi/context';
import React, { useContext,  } from 'react';






const InstallToggeFutton = ({ acceptedApps, size }) => {
  
  const {ins,setIns} = useContext(IntalledAppsContext);
  const handelinstall = (acceptedApps) => {
    setIns([...ins,acceptedApps])
  
  };
  console.log(ins)

  return (
    <div>
      <button
        onClick={() => handelinstall(acceptedApps)}
        className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow"
      >
        Install Now ({size} MB)
      </button>
    </div>
  );
};

export default InstallToggeFutton;