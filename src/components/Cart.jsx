import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../utils/cartSlice';
import { Link } from 'react-router-dom';

function Cart() {

    const cartItems = useSelector((store)=>store.cart.items)
    const dispatch = useDispatch()
    function handleClearCart(){
        dispatch( clearCart() )
    }
  return (
    <div>
        <button onClick={handleClearCart} className='bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-[10px] shadow transition-all duration-200 p-2 m-6'>Clear Cart</button>
        <h1 className='text-center font-bold text-2xl mb-6'>List of items added in your cart</h1>
        {
            cartItems.map((foodItem)=>{
                return (
                    <div className="flex w-3/4 mx-auto mb-10 border-b-4 p-4">
                        <div className="flex flex-col w-3/4">
                        <h1>{foodItem.card.info.name}</h1>
                        <h1>{foodItem.card.info.defaultPrice/100} /-</h1>
                        <h1>{foodItem.card.info.category}</h1>
                        </div>
                        <img
                        className="w-52 h-44 rounded-md border shadow-lg border-gray-100"
                        src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${foodItem.card.info.imageId}`}
                        alt=""
                        />
                    </div>
                );
            })
        }
    </div>
  )
}

export default Cart