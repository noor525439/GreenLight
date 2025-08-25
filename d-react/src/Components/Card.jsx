import React from 'react'
import card from"../assets/images/card.png"

const Card = () => {
  return (
    <div className=' p-6 md:p-10' >
        <div className='flex justify-between items-center mb-6'>
      <h1 className=' text-3xl font-extrabold text-purple-900 '>Our Websites</h1>
      <button className='border-black bg-green-600 text-white justify-end'>See more websites</button></div>
     <div className='w-full '> <img src={card} alt="" />
    </div></div>
  )
}

export default Card;
