import React from "react";

const Help = () => {
  return (
    <div className=" bg-gray-50 flex flex-col items-center justify-center px-4 py-10">
      <h2 className="text-3xl font-bold text-orange-600 mb-2">Help & Support</h2>
      <p className="text-gray-600 text-center max-w-md mb-6">
        Need assistance? We are here to help you with your orders, payments, and account issues.
      </p>

      <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md text-center">
        <p className="text-gray-700 mb-2">
           <span className="font-semibold">Email:</span>{" "}
          <a href="mailto:support@swiggyclone.com" className="text-orange-600 hover:underline">
            support@swiggyclone.com
          </a>
        </p>
        <p className="text-gray-700">
           <span className="font-semibold">Phone:</span> +91 98765 43210
        </p>
      </div>
    </div>
  );
};

export default Help;
