import axios  from "axios";
// import { useSelector, useDispatch } from "react-redux";
// import { setProducts } from "../redux/products/productsSlice.js";


const Api = axios.create({
    baseURL: "https://fakestoreapi.com",
    headers: {
      "Content-Type": "application/json",
    },
})

const PostApi = () => {
    
    return Api.get("/products").then((res) => res.data)
}

export {
    PostApi
}

// export postApi