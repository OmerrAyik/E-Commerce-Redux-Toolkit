import React from "react";
import { useNavigate } from "react-router-dom";

const ProductInfoArea = ({ product }) => {
  const { id, title, image, price } = product;
  const navigate = useNavigate();

  return (
    <div className="group w-full max-w-[280px]">
      <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        
        {/* Image area */}
        <div className="relative flex items-center justify-center bg-gray-50 p-6">
          <img
            className="h-40 w-40 object-contain transition-transform duration-300 group-hover:scale-105"
            src={image}
            alt={title}
            loading="lazy"
          />

          {/* Top badge */}
          <span className="absolute left-4 top-4 rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
            New
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3 p-5">
          <h3 className="line-clamp-2 text-[15px] font-semibold text-gray-800">
            {title}
          </h3>

          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">${price}</span>

            {/* rating icon / graph */}
            <img className="h-6 w-6 opacity-70" src="/images/graph.png" alt="" />
          </div>

          <button
            onClick={() => navigate(`/products/${id}`)}
            className="mt-2 w-full rounded-xl cursor-pointer bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-gray-800 active:scale-[0.98]"
          >
            Detaylı Bak
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductInfoArea;
