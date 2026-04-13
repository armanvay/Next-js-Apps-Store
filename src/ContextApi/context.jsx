"use client";
import { createContext, useState } from "react";

export const IntalledAppsContext = createContext();

const ContextApi = ({ children }) => {
  const [ins, setIns] = useState([]);

  const data = {
    ins,
    setIns,
  };

  return (
    <IntalledAppsContext.Provider value={data}>
      {children}
    </IntalledAppsContext.Provider>
  );
};

export default ContextApi;
