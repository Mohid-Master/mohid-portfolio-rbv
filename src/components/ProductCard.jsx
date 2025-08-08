import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from "react-redux";
import { addProductInCart } from "../redux/products/productsSlice.js";


const ProductCard = ({product,idx}) => {
  const cartArray = useSelector((state) => state.products.cartArray);
  const dispatch = useDispatch();
 
  // const {product, productSelector,idx,productInCart,setProductInCart} = props
 return (
 <div className="productCard p-2 flex flex-col w-50 text-center  items-center justify-center rounded-2xl bg-white border-0 border-black shadow-sm min-w-50 gap-2">
        <img src={product.image} alt="" className="w-50 h-50 m-4" />
        <h2 className='text-md font-bold' >{product.title}</h2>
        {/* <h5 className='text-sm' >{product.description}</h5> */}
        <p  >{product.price} $ </p>
        <NavLink to={`/productDetailsPage/${idx}`}  className='rounded-2xl border-2 border-black text-center emerald-btn text-green active:scale-.9 px-3 py-1 '> Know More </NavLink>
        {/* <button className='rounded-2xl py-px px-2 emerald-btn2 border-black text-center text-green active:bg-emerald-950' onClick={()=>{
          if(productInCart.find(productfromcart => productfromcart.title == product.title )
          ){
        let p = productInCart.find(productfromcart => productfromcart.title == product.title)
        p.quantity ? p.quantity : p.quantity = 1
        p.quantity = p.quantity + 1
        setProductInCart([...productInCart.filter(productfromcart => productfromcart.title != product.title),p])
        
          }
          else{
            let p = product
            p.quantity = 1 
            // console.log(p)
            setProductInCart([...productInCart,p])
          }
        }} > Add to cart </button> */}
           <button className='rounded-2xl py-px px-2 emerald-btn2 border-black text-center text-green active:bg-emerald-950' onClick={() => dispatch(addProductInCart(idx))} > Add to cart </button>
    </div>
 )
};

export default ProductCard;