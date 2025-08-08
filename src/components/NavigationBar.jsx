import React from "react";
import { NavLink } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Cart from "./Cart.jsx";
import CartSidebar from "./CartSidebar.jsx";
import { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export const NavigationBar = () => {
  const [cartSidebar, toggleCartSidebar] = useState(false);
useGSAP(() => {
const tl = gsap.timeline()
  tl.from(".navLogo",{
    y:-50,
    opacity:0,
    duration:0.5,
    // stagger:0.5,
    delay:.2,
  })
    tl.from(".cart",{
    y:50,
    opacity:0,
    duration:0.5,
    // stagger:0.5,
  })
})
  return (
    <>
      <CartSidebar cartSidebar={cartSidebar} setCartSidebar={toggleCartSidebar}/>
      <div className="navBar shadow-sm backdrop-blur-2xl sticky t-10 z-300 p-1 flex justify-between items-center">
        <h1 className="text-2xl font-bold navLogo">
          <NavLink to="/">React Store</NavLink>
        </h1>
        <div className="flex" onClick={() => toggleCartSidebar(!cartSidebar)}>
          <Cart>
            <ShoppingCartIcon />
          </Cart>
        </div>
      </div>
    </>
  );
};

export default NavigationBar;
