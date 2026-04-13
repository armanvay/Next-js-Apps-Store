import Link from 'next/link';
import React from 'react';
import { FaExclamationTriangle, FaHome } from 'react-icons/fa';

const  NotFoundPage= () => {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="text-center bg-white shadow-xl rounded-2xl p-10 max-w-lg">
          <FaExclamationTriangle className="text-7xl text-red-500 mx-auto mb-6" />

          <h1 className="text-6xl font-bold text-gray-800 mb-3">404</h1>

          <h2 className="text-3xl font-semibold text-gray-700 mb-4">
            Page Not Found
          </h2>

          <p className="text-gray-500 mb-8">
            Sorry, the page you are looking for does not exist or has been
            moved.
          </p>

          <Link
           href={"/"}
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl hover:scale-105 duration-300"
          >
            <FaHome />
            Back Home
          </Link>
        </div>
      </section>
    );
};

export default NotFoundPage;