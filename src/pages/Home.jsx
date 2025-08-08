import React, { useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { useSelector } from "react-redux";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const productGridRef = useRef();
  const products = useSelector((state) => state.products.productsArray);
// setTimeout(() => {
  useGSAP(() => {
    gsap.from(".productCard", {
      y: 100,
      opacity: 0,
      // margin:"10px",
      // x:10,
      filter: "blur(5px)",
      duration: 0.3,
      stagger: 0.5,
      scrollTrigger: {
        trigger: ".productGrid",
        scroller: "body",
        start: "-100px center", // Animation starts when top of element hits center of viewport
        end: "90% center",
        scrub: 2,
        // markers: true,
      },
    });
  });
// }, 2000);
  return (
  <div
        ref={productGridRef}
        className="py-4 productGrid flex relative flex-wrap justify-center gap-4 px-4 w-full "
      >
        {products.map((product, idx) => {
          return (
            <ProductCard product={product} key={idx} idx={product.uniqueId} />
          );
        })}
      </div>
  );
};

export default Home;
