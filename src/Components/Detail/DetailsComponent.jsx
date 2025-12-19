import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { AddToCart } from "../../redux/cartSlice";
const DetailsComponent = ({ productDetail }) => {
  const dispatch = useDispatch();
  
  const [quantity, setQuatity] = useState(0);

  const Decrement = () => {
    if (quantity > 0) setQuatity(quantity - 1);
  };

  const Increment = () => {
    if (quantity < productDetail?.rating?.count)
      setQuatity(quantity + 1);
  };

  const AddToBasket = () => {
    dispatch(
      AddToCart({
        id: productDetail?.id,
        title: productDetail?.title,
        image: productDetail?.image,
        price: productDetail?.price,
         quantity: quantity
      })
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

        {/* IMAGE */}
        <div className="flex items-center justify-center rounded-3xl border border-gray-200 bg-white shadow-lg">
          <img
            className="h-[420px] object-contain transition duration-500 hover:scale-105"
            src={productDetail?.image}
            alt=""
          />
        </div>

        {/* INFO */}
        <div className="flex flex-col gap-6 rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
          <h1 className="text-3xl font-bold text-gray-900">
            {productDetail?.title}
          </h1>

          <div className="flex gap-4">
            <span className="rounded-full bg-gray-100 px-4 py-1 text-sm font-semibold text-gray-700">
              ⭐ {productDetail?.rating?.rate}
            </span>
            <span className="rounded-full bg-gray-100 px-4 py-1 text-sm font-semibold text-gray-700">
              Stock: {productDetail?.rating?.count}
            </span>
          </div>

          <div className="text-4xl font-extrabold text-gray-900">
            {productDetail?.price} TL
          </div>

          <p className="text-gray-600 leading-relaxed">
            {productDetail?.description}
          </p>

          {/* QUANTITY */}
          <div className="flex items-center gap-6">
            <div
              onClick={Increment}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border border-gray-300 text-2xl font-bold transition hover:bg-gray-100 active:scale-95"
            >
              +
            </div>

            <input
              className="h-12 w-16 rounded-xl border border-gray-300 text-center text-xl font-bold outline-none"
              type="text"
              value={quantity}
              readOnly
            />

            <div
              onClick={Decrement}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border border-gray-300 text-2xl font-bold transition hover:bg-gray-100 active:scale-95"
            >
              −
            </div>
          </div>

          {/* ADD TO CART */}
          <button
            onClick={AddToBasket}
            className="mt-6 flex cursor-pointer items-center justify-center rounded-2xl bg-gray-900 px-6 py-4 text-lg font-bold text-white transition-all duration-300 hover:bg-gray-800 hover:shadow-xl active:scale-95"
          >
            Sepete Ekle
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailsComponent;
