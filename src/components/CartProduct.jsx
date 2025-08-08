import React from "react";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addProductInCart,decreaseProductQtyInCart } from "../redux/products/productsSlice.js";

const CartProduct = ({ product }) => {
  const [qty,setQty] = useState(0)
  useEffect(() => {
    setQty(product.quantity)
  }, [product.quantity]);
  // const rp = useSelector((state) => state.products.productsArray[product.uniqueId]);
  const dispatch = useDispatch();
  
  return (
    <div className="item flex justify-between shadow-sm w-full gap-4 p-1 bg-white rounded-md items-center ">
      <span className="flex gap-1 items-center justify-center">
        <span
          className="decrease py-0 px-2 rounded-full border-2 "
          onClick={() => dispatch(decreaseProductQtyInCart(product.uniqueId))}
        >
          -
        </span >
        <span className="py-.2 px-.3 rounded-full">{qty}</span>
        <span
          className="increase py-0 px-2 rounded-full border-2"
          onClick={() => dispatch(addProductInCart(product.uniqueId))}
        >
          +
        </span>
      </span>{" "}
      <h2 className="text-sm font-bold w-full">{product.title}</h2> <h4>{product.price}</h4>
    </div>
  );
};

export default CartProduct;
