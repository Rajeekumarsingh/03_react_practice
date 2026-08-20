import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import { Link } from "react-router-dom";
import axios from "axios";
const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchData = async () => {
    setLoading(true);
    const response = await axios.get("https://fakestoreapi.com/products");

    // console.log(response.data);
    setProducts(response.data);

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <Loader className={"mt-28"} />;

  return (
    <>
      <div></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 p-5">
        {products.map((item) => {
          return (
            <div
              key={item.id}
              className="flex flex-col justify-center items-center bg-gray-600 shadow-md border-2 rounded-2xl"
            >
              <div>
                <img
                  className="w-40 h-40 object-contain"
                  src={item.image}
                  alt=""
                />
              </div>
              <div className="text-center">
                <h4>{item.title}</h4>
                <h4>{item.category}</h4>
                <h4>
                  Rs {"=>"}
                  {item.price}
                </h4>
                <Link to={`/products/${item.id}`}>
                  <button className="bg-gray-700 p-2 px-8 rounded-md shadow-2xl shadow-gray-950 cursor-pointer text-lg text-white my-2">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Products;
