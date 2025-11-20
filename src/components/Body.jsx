import React, { useEffect, useState } from 'react'
import RestaurantCard from './RestaurantCard'
import ApiCalling from './ApiCalling'
import Search from './Search';


function Body() {
  let restArr = ApiCalling();

  const [allRestArr, setAllRestArr] = useState(restArr);
  const [isClicked, setIsClicked] = useState(false)
  const [isClicked2, setIsClicked2] = useState(false)

  useEffect(() => {
    if (restArr && restArr.length) {
      setAllRestArr(restArr)
    }
  }, [restArr])

  function filterTopRatedRest(restArr) {
    let ratingFilteredArr = restArr.filter(restaurant => restaurant.info.avgRating >= 4.3)
    setAllRestArr(ratingFilteredArr);
    setIsClicked(true)
    setIsClicked2(false)
  }

  function resetFilter(restArr) {
    setAllRestArr(restArr);
    setIsClicked(false)
    setIsClicked2(true)
  }


  return (
    <div>
      <div className="px-6 py-4">
        <h1 className="font-bold text-xl md:text-2xl mb-6">
          Restaurants with online food delivery in Siddipet
        </h1>

        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={() => filterTopRatedRest(restArr)}
            className={`px-4 py-2 rounded-xl border font-semibold transition duration-200 ${isClicked ? "bg-yellow-100 border-yellow-400" : "border-gray-300 hover:bg-yellow-50"
              }`}
          >
            Rating 4.3+
          </button>

          <button
            onClick={() => resetFilter(restArr)}
            className={`px-4 py-2 rounded-xl border font-semibold transition duration-200 ${isClicked2 ? "bg-yellow-100 border-yellow-400" : "border-gray-300 hover:bg-gray-50"
              }`}
          >
            Reset
          </button>
        </div>
      </div>

      <div>
        <Search restArr={restArr} setAllRestArr={setAllRestArr} />
      </div>
      
      <div className='flex flex-wrap w-10/12 m-auto'>
        <RestaurantCard restArr={allRestArr} />
      </div>
    </div>

  )
}

export default Body