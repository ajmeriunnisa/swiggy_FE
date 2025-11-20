
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { addItem, removeItem } from '../utils/cartSlice';

function RestaurantDetail() {
  const { id } = useParams();
  const [foodItemDetails, setFoodItemDetails] = useState([]);

  useEffect(() => {
    const API = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=${id}&submitAction=ENTER`;

    async function calling() {
      try {
        let resp = await axios.get(API);
        setFoodItemDetails(
          resp.data.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[4].card.card.itemCards
        );
      } catch (error) {
        console.error("Error fetching menu:", error);
      }
    }

    calling();
  }, [id]);

  const dispatch=useDispatch();

  function handleAddItem(foodItem){
    dispatch(addItem(foodItem))
  }

function handleRemoveItem(){
  dispatch(removeItem());
}

  return (

    <div className="bg-gray-50 min-h-screen py-8">
      <h1 className="text-center font-bold text-3xl mb-8 text-gray-800">
        List of items available
      </h1>

      <div className="space-y-6">
        {foodItemDetails.map((foodItem, index) => (
          <div
            key={index}
            className="flex w-11/12 md:w-3/4 mx-auto items-center justify-between bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-5 border border-gray-100"
          >
            {/* Left Section */}
            <div className="flex flex-col space-y-1 w-3/4">
              <h2 className="text-lg font-semibold text-gray-800">
                {foodItem.card.info.name}
              </h2>
              <p className="text-gray-600 font-medium">
                {(foodItem.card.info.price || foodItem.card.info.defaultPrice) / 100}/-
              </p>
              <p className="text-sm text-gray-500">{foodItem.card.info.category}</p>
            </div>

            {/* Right Section */}
            <div className="relative flex flex-col items-center">
              <img
                className="w-40 h-32 object-cover rounded-xl border shadow-sm mb-3"
                src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${foodItem.card.info.imageId}`}
                alt={foodItem.card.info.name}
              />
              <button onClick={()=>handleAddItem(foodItem)} className="px-4 py-1 bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-lg shadow transition-all duration-200">
                Add +
              </button>
              <button onClick={handleRemoveItem} className="px-4 py-1 bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-lg shadow transition-all duration-200 mt-3">
                Remove -
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantDetail;
