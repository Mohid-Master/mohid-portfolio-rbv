import React from 'react'
import { useState,useEffect } from 'react'
// import second from './second.jsx'
import { useSelector, useDispatch } from "react-redux";
// import { setProducts } from "../redux/products/productsSlice.js";


const Cart = ({children}) => {
  const productsInCart = useSelector((state) => state.products.cartArray);
  const dispatch = useDispatch();
  const [cartItems, setCartItems] = useState(0)
  // Use useEffect to update cartItems when productInCart changes
  useEffect(() => {
    // console.log(productsInCart)
    if (productsInCart) {
      setCartItems(productsInCart.length);
    } else {
      setCartItems(0);
    }
  }, [productsInCart]); // Dependency array ensures this runs only when productInCart changes
  
  return (
    <>

    <div className='cart relative text-3xl pr-3'>
      <span className='text-sm rounded-full bg-white shadow-sm text-center text-black top-0 right-0 px-1.5 py-0.1 flex items-center justify-center absolute '>{cartItems}</span>
      {children}
    </div>
    </>
  )
}

export default Cart