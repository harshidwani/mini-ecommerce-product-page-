import React from 'react'

export default function catagory({finalcategory}) {

  let cat=finalcategory.map((v,i)=>{
    return(
       <li key={i} className='bg-[#ccc] p-[7px] cursor-pointer text-[20px] font-serif font-[500] mb-2'>{v.name}</li>
    )
  })
  return (
    <div>
      <h3 className='bg-gray-700 p-[10px] text-yellow-400 mb-2'> Product Catogary</h3>
      <ul>
       {cat}
       
      </ul>
    </div>
  )
}

