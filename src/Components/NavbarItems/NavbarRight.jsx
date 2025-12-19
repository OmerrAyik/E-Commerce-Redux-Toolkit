import React, { useEffect } from 'react'
import { IoSearchOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { CiShoppingBasket } from "react-icons/ci";
import { useDispatch, useSelector } from 'react-redux';
import { getCartTotal } from '../../redux/cartSlice';
import { useNavigate } from 'react-router-dom';
const NavbarRight = () => {
  const navigate = useNavigate();
    const { carts ,itemsCount} = useSelector(state => state.carts);
  const dispatch= useDispatch();

   useEffect(() => {
      dispatch(getCartTotal())
  }, [dispatch])
    console.log(carts);
  return (
    <div className='flex items-center gap-5 '>
        <div className='flex items-center bg-gray-200 rounded-full  p-2'>
            <input className='p-1 pl-5 mr-3 focus:outline-none ' type="text" placeholder='Arama Yapınız ...' />
            <IoSearchOutline className='text-2xl cursor-pointer mr-4'/>
        </div>
        <CiHeart className='text-2xl cursor-pointer' />
        <div onClick={()=>navigate("cart")} className='relative'>
            <div className='absolute -top-3 bg-red-500 rounded-full w-6 h-6 ml-4.5 mb- text-center pb-5'>{itemsCount}</div>
            <CiShoppingBasket className='text-2xl cursor-pointer'/>
        </div>
    </div>
  )
}

export default NavbarRight