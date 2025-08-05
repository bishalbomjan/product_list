"use client";
import React, { useEffect, useState } from "react";

const page = () => {
  const productList = [
    {
      id: 1,
      name: "Television",
      cateogory: "electronic",
      image:
        "https://www.sukumart.com/images/2025/07/6ddac7cd6e1d361f19eca3f3ce384693-300x300.png",
      price: 5000,
    },
    {
      id: 2,
      name: "Car",
      cateogory: "vechile",
      image:
        "https://i.abcnewsfe.com/a/f43853f3-9eaf-4048-9ae7-757332c5787e/mclaren-1-ht-gmh-240412_1712928561648_hpMain_16x9.jpg?w=1600",
      price: 100000,
    },
    {
      id: 3,
      name: "Book",
      cateogory: "Education",
      image:
        "https://www.shutterstock.com/image-photo/book-open-pages-close-up-600nw-2562942291.jpg",
      price: 100000,
    },
    {
      id: 4,
      name: "Truck",
      cateogory: "vechile",
      image:
        "https://www.topmarkfunding.com/wp-content/uploads/2024/04/iStock-505720596-1-1024x684.jpg",
      price: 100000,
    },
    {
      id: 5,
      name: "Truck",
      cateogory: "vechile",
      image:
        "https://www.topmarkfunding.com/wp-content/uploads/2024/04/iStock-505720596-1-1024x684.jpg",
      price: 100000,
    },
    {
      id: 6,
      name: "Truck",
      cateogory: "vechile",
      image:
        "https://www.topmarkfunding.com/wp-content/uploads/2024/04/iStock-505720596-1-1024x684.jpg",
      price: 100000,
    },
    {
      id: 7,
      name: "Truck",
      cateogory: "vechile",
      image:
        "https://www.topmarkfunding.com/wp-content/uploads/2024/04/iStock-505720596-1-1024x684.jpg",
      price: 100000,
    },
    {
      id: 8,
      name: "Truck",
      cateogory: "vechile",
      image:
        "https://www.topmarkfunding.com/wp-content/uploads/2024/04/iStock-505720596-1-1024x684.jpg",
      price: 100000,
    },
  ];
  const [search, setSearch] = useState("");
  const [display, setDisplay] = useState([]);
  useEffect(() => {
    if (search.length >= 3) {
      const prod = productList.filter((item) =>
        item.cateogory.toLowerCase().includes(search.toLowerCase())
      );
      setDisplay(prod);
    }
  }, [search]);
  return (
    <>
      {/* <div className="flex flex-wrap gap-5 mt-4">
        {productList.map((item) => {
          return (
            <div key={item.id}>
              <img
                className="w-50 h-30 object-cover"
                src={item.image}
                alt={item.name}
              />
              <div className="flex justify-between">
                <p className="text-gray-700">{item.name}</p>
                <p>${item.price}</p>
              </div>
              <p>Category {item.cateogory}</p>
            </div>
          );
        })}
      </div> */}
      <div className="mt-2">
        <label htmlFor="search">Search </label>
        <input
          className="border-1 rounded-full p-1 pl-4 hover:border-gray-500"
          type="text"
          placeholder="Enter Product name"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {display.length === 0 && <p>Product not found.</p>}
      {display && (
        <div className="flex flex-wrap gap-5 mt-4">
          {display.map((item) => {
            return (
              <div key={item.id}>
                <img
                  className="w-50 h-30 object-cover"
                  src={item.image}
                  alt={item.name}
                />
                <div className="flex justify-between">
                  <p className="text-gray-700">{item.name}</p>
                  <p>${item.price}</p>
                </div>
                <p>Category {item.cateogory}</p>
              </div>
            );
          })}
        </div>
      )}
      {/* {search && (
        <div className="flex flex-wrap gap-5 mt-4">
          {search.length > 3 &&
            productList
              .filter(
                (item) => item.cateogory.toLowerCase() === search.toLowerCase()
              )
              .map((item) => (
                <div key={item.id}>
                  <img
                    className="w-50 h-30 object-cover"
                    src={item.image}
                    alt={item.name}
                  />
                  <div className="flex justify-between">
                    <p className="text-gray-700">{item.name}</p>
                    <p>${item.price}</p>
                  </div>
                  <p>Category {item.category}</p>
                </div>
              ))}
        </div>
      )} */}
    </>
  );
};

export default page;
