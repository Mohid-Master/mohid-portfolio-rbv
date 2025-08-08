import React from 'react'
import { useState, useEffect } from 'react'
import CartProduct from './CartProduct.jsx'
import { useSelector, useDispatch } from "react-redux";
import { addProductInCart,decreaseProductQtyInCart } from "../redux/products/productsSlice.js";


const CartSidebar = ({cartSidebar,setCartSidebar}) => {
  const products = useSelector((state) => state.products.productsArray);
  const productsInCart = useSelector((state) => state.products.cartArray);
  // const productInCart = cartArray
  const [cartItems, setCartItems] = useState(0)
  const [totalPrice, setTotalPrice] = useState(0);
  // Use useEffect to update cartItems when productInCart changes
  useEffect(() => {
    if (productsInCart) {
      setCartItems(productsInCart.length);
      const total = productsInCart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      setTotalPrice(total);
    } else {
      setCartItems(0);
      setTotalPrice(0);
    }
  }, [productsInCart]); // Dependency array ensures this runs only when productInCart changes


  const classes = 'cartSidebar fixed h-full w-full sm:w-2/3 md:w-1/2 lg:w-1/3 top-0 right-0 bg-white shadow-sm flex flex-col items-center justify-start text-md gap-2 p-4 z-150 pt-13 transform transition-transform ease-in-out duration-300 ';

  // if (!cartSidebar) return null;

  return (
    <>
      <div className={`overlay fixed inset-0 bg-black opacity-50 z-40 ${cartSidebar ? ' ' : 'close'}`} onClick={() => setCartSidebar(false)}></div>
      <div className={`${classes} ${cartSidebar ? 'translate-x-0' : ' close'}`}>
        <button onClick={() => setCartSidebar(false)} className="absolute top-4 right-4 shadow-sm shadow-gray bg-gray-100 hover:bg-gray-200 px-2 rounded-2xl text-2xl">&times;</button>
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <div className="item flex justify-between w-full p-1 gap-5 bg-gray-100 rounded-md items-start font-semibold">
        <span className='px-5'>Qty</span> <h2 className='w-full'>Product Name</h2> <h4 className='text-right'>Price per PCs</h4>
      </div> 
        {cartItems === 0 ? (
          <div className="flex justify-center items-center h-full">
            <h1 className="text-3xl text-gray-500">Cart is Empty</h1>
          </div>
        ) : (
          <div className="flex-grow overflow-y-auto w-full">
            {productsInCart.map((product,idx) => (
              <CartProduct
                product={product}
                key={idx}
                // pId={idx}
                // onQuantityChange={handleQuantityChange}
                // onRemoveItem={de}
              />
            ))}
          </div>
        )}
        <div className="w-full border-t mt-4 pt-4 flex justify-between items-center">
          <span className="text-xl font-bold">Total: ${totalPrice.toFixed(2)}</span>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50" disabled={cartItems === 0}>Checkout</button>
        </div>
    </div>
    </>
  )
}

export default CartSidebar