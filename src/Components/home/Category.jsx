import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { GetCategories } from '../../redux/CategorySlice';

const Category = ({setCategory}) => {
  const {categories}= useSelector(state=> state.categories);
  const dispatch= useDispatch()
  console.log(categories)
  useEffect(()=>{
    dispatch(GetCategories())
  },[dispatch])

  console.log(categories);
  return (  
    <div className='w-180 bg-gray-100 pl-4 mt-4 mr-6'>
      <div className='px-2 mt-4 mb-2 text-lg font-bold '>Kategoriler</div>
      <div className=''>
        {categories.map((category,index)=>(
          <div onClick={()=>setCategory(category)} className='p-2 gap-6 hover:bg-gray-200 cursor-pointer' key={index}>{category}</div>
        ))}
      </div>
    </div>
  )
}

export default Category