"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Mynavlink = () => {
  const pathname = usePathname();

  const navClass = (path) =>
    `font-bold p-2 transition-all duration-300 ${pathname === path ? "bg-purple-100 rounded border border-purple-500" : "hover:text-purple-500"}`;
  return (
    <ul className="flex flex-wrap gap-5">
      <li>
        <Link href="/" className={navClass("/")}>
          Home
        </Link>
      </li>

      <li>
        <Link href="/apps" className={navClass("/apps")}>
          Apps
        </Link>
      </li>

      <li>
        <Link href="/installation" className={navClass("/installation")}>
          Installation
        </Link>
      </li>

      <li>
        <Link href="/dashboard" className={navClass("/dashboard")}>
          Dashboard
        </Link>
      </li>
    </ul>
  );
};

export default Mynavlink;
