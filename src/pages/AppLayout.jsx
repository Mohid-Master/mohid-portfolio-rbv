import React from 'react'
import { Outlet } from 'react-router-dom';
import NavigationBar from "../components/NavigationBar.jsx";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setProducts } from "../redux/products/productsSlice.js";
import { PostApi } from "../api/postApi.jsx";
import {useTransition} from "react";

const AppLayout = () => {
  const products = useSelector((state) => state.products.productsArray);
  const dispatch = useDispatch();
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    startTransition(async ()=>{
      const res = await PostApi()
      console.log(res)
      dispatch(setProducts(res))
    })
  }, []);

    if(isPending) return (
      <div className="w-full h-full overflow-x-hidden relative">
        <NavigationBar />
        <div className="w-full h-300 p-45 flex item-center justify-center ">
        <div className="loader"></div></div>
      </div>
    )
 
  return (
    <div className="w-full h-full overflow-x-hidden relative">
      <NavigationBar />
      <Outlet />
    </div>
  )
}

export default AppLayout