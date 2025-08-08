import React from 'react';
import { useSelector, useDispatch } from "react-redux";
import { addProductInCart, selectProductsByCategory } from "../redux/products/productsSlice.js";
import ProductCard from '../components/ProductCard.jsx';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

const ProductDetailsPage = () => {
  const products = useSelector((state) => state.products.productsArray);
  const pId = useParams()
  // console.log(pId)
// const ProductDetailsPage = () => {
  // const products = useSelector((state) => state.products.productsArray);
  // const pId = useParams()
  useEffect(() => {
    window.scrollTo({
      top: 0, // Specifies the Y-coordinate to scroll to (e.g., 0 for the top of the page)
      left: 0, // Specifies the X-coordinate to scroll to (optional, defaults to current X-position)
      behavior: "smooth" // Enables smooth scrolling animation
    });
  }, [pId]);

  // const product = products[pId.id]
  // const dispatch = useDispatch()

  // Add a check to ensure product exists before accessing its properties

  const product = products[pId.id]
  const dispatch = useDispatch()

  // Add a check to ensure product exists before accessing its properties
  if (!product) {
    return <div>Loading...</div>; // Or render an error message
  }

  const productsInCategory = useSelector((state) =>
    selectProductsByCategory(state, product.category)
  );

  return (
    <div className="container mx-auto mt-20 px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2">
          <img src={product.image} alt={product.title} className="w-full h-96 object-contain rounded-lg shadow-md" />
        </div>
        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
          <p className="text-2xl text-gray-800 mb-4">${product.price}</p>
          <p className="text-gray-700 mb-6">{product.description}</p>
          <div className="flex items-center mb-6">
            <span className="text-yellow-500 text-lg mr-1">{product.rating.rate}</span>
            {/* Star Icon */}
            <svg className="w-6 h-6 text-yellow-500 fill-current" viewBox="0 0 24 24">
              <path d="M12 .587l3.668 7.425L22 9.387l-5 4.867 1.179 6.88L12 17.354l-6.179 3.78 1.179-6.88-5-4.867 7.332-1.375L12 .587z" />
            </svg>
            <span className="text-gray-600 text-lg ml-2">({product.rating.count} reviews)</span>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition duration-300" onClick={() => dispatch(addProductInCart(pId.id))}>
            Add to Cart
          </button>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">More from {product.category}</h2>
        <div className="flex overflow-auto gap-5 shrink-0">
 {productsInCategory.map(product => (
            <ProductCard product={product} key={product.uniqueId} idx={product.uniqueId} />
            // <ProductCard key={p.id} product={p} />
 ))}
        </div>
      </div>
    </div>
  );
};



export default ProductDetailsPage