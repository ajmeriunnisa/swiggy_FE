import React from "react";
import { Link } from "react-router-dom";

function RestaurantCard({ restArr }) {
  return (
    
    <div className="flex flex-wrap justify-center gap-6 p-4">
      {restArr.map((item) => (

        <Link to={`/restaurant/${item.info.id}`}>
        <div
          key={item.info.id}
          className="w-80 h-90  bg-white shadow-md rounded-2xl p-8 hover:scale-105 transition-transform duration-200 overflow-hidden"
        >
          <img
            className="w-full h-40 object-cover rounded-xl"
            src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${item.info.cloudinaryImageId}`}
            alt={item.info.name}
          />

          <h1 className="font-bold text-lg mt-2 wrap-break-word" title={item.info.name}>
            {item.info.name}
          </h1>

          <div className="flex items-center text-sm mt-1">
            <span className="font-semibold">{item.info.avgRating}<span className="text-yellow-500">*</span></span>
            <span className="mx-2 text-gray-500">{item.info.sla.slaString}</span>
          </div>

          <p className="text-gray-600 text-sm truncate">
            {item.info.cuisines.join(", ")}
          </p>

          <p className="text-gray-500 text-sm">{item.info.locality}</p>

        </div>
          </Link>
      
      ))}
    </div>
    
  );
}

export default RestaurantCard;
