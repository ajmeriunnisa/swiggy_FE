import React, { useEffect, useState } from 'react'
import axios from 'axios'

function ApiCalling() {

    const[allRestaurantsArr,setAllRestaurantsArr]=useState([])

    useEffect(()=>{
        const API="https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=18.1093609&lng=78.83968&carousel=true&third_party_vendor=1"
    
        async function calling(){
           let res= await axios.get(API);
         //   console.log(res.data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
           setAllRestaurantsArr(res.data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
        }
        calling()
    },[])

  return allRestaurantsArr;
}

export default ApiCalling