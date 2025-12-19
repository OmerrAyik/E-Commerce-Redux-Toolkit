import React from 'react'

const Sorting = ({setSort}) => {
  return (
    <div className='flex items-center justify-end bg-gray-100 mt-5 p-5'>
      <select onChange={(e)=> setSort(e.target.value)} className='bg-gray-200 p-3 px-5 cursor-pointer'>
        <option disabled value="">SEÇİNİZ</option>
        <option value="inc">Artan</option>
        <option value="dec">Azalan</option>
      </select>
    </div>
  )
}

export default Sorting