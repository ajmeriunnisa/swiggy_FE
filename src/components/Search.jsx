import React, { useState } from "react";

function Search({ restArr, setAllRestArr }) {
  const [searchText, setSearchText] = useState("");

  function handleInp(searchedText) {
    const searchedRest = restArr.filter((restaurant) =>
      restaurant.info.name.toLowerCase().includes(searchedText.toLowerCase())
    );
    setAllRestArr(searchedRest);
  }

  return (
    <div className="flex justify-center my-6">
      <input
        type="text"
        placeholder="Search the Restaurant..."
        value={searchText}
        onChange={(e) => {
          setSearchText(e.target.value);
          handleInp(e.target.value);
        }}
        className="w-80 md:w-96 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 shadow-sm transition duration-200"
      />
      <button
        onClick={() => handleInp(searchText)}
        className="ml-3 bg-orange-400 hover:bg-orange-500 text-white font-semibold px-5 py-3 rounded-xl shadow-md transition duration-200"
      >
        Search
      </button>
    </div>
  );
}

export default Search;
