import React from "react";
import { removeFromCart } from "../redux/cartSlice";
import { useDispatch } from "react-redux";

const CartComp = ({ cart }) => {
    const dispatch = useDispatch()
  return (
    <div className="flex items-center justify-between gap-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-lg">


      <div className="flex items-center gap-4">
        <div className="h-24 w-24 flex-shrink-0 rounded-xl border border-gray-200 bg-gray-50 p-2">
          <img
            src={cart?.image}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>


        <div className="flex flex-col gap-1">
          <h3 className="max-w-[280px] truncate text-base font-semibold text-gray-900">
            {cart?.title}
          </h3>
          <p className="max-w-[280px] truncate text-sm text-gray-500">
            {cart?.description}
          </p>
        </div>
      </div>


      <div className="flex flex-col items-end gap-1">
        <span className="text-lg font-bold text-gray-900">
          {cart?.price} TL
        </span>
        <span className="text-sm text-gray-500">
          Adet: ({cart?.quantity})
        </span>
      </div>

      {/* REMOVE */}
      <div
        onClick={()=> dispatch(removeFromCart(cart?.id))}
        className="cursor-pointer text-white bg-red-500 rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-red-400 hover:bg-red-50 hover:text-red-500 active:scale-95"
      >
        Ürünü Sil
      </div>
    </div>
  );
};

export default CartComp;
