import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ClearCart, getCartTotal } from "../redux/cartSlice";
import CartComp from "../Components/CartComp";

const Cart = () => {
  const { carts, totalAmount } = useSelector((state) => state.carts);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCartTotal());
  }, [dispatch]);
  console.log(carts);
  return (
    <div>
      {carts?.length > 0 ? (
        <div>
          {carts.map((cart, i) => (
            <CartComp key={i} cart={cart} />
          ))}
          <div>TOPLAM TUTAR</div>
          <span>{totalAmount}</span>
          <button
            onClick={() => dispatch(ClearCart())}
            className="mt-4 w-full cursor-pointer rounded-2xl border border-red-500 bg-red-500 py-3 text-sm font-bold text-white transition hover:bg-red-600 active:scale-95"
          >
            Tüm Ürünleri Sil
          </button>
        </div>
      ) : (
        <div>Kartınız Boş ...</div>
      )}
    </div>
  );
};

export default Cart;
