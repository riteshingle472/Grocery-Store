import React, { useState } from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'

const Card = (props) => {

  // const handleClick = () => {
  //   {props.like ? false : true}
  //   alert('click')
  // }

  return (
    <div className='bg-zinc-100 p-5 rounded-2xl'>
        {/* Icon Container */}
      <div className='flex justify-between'>
        {/* Heart Container */}

        <span className={`text-3xl cursor-pointer text-zinc-400`}>
            <FaHeart/>
        </span>

      {/* Plus Button */}
        <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white p-3 rounded-lg cursor-pointer'>
            <FaPlus/>
        </button>
      </div>

      {/* Image Div */}
      <div className='w-full h-50'>
        <img src={props.image} className='object-contain w-full h-full'/>
      </div>

      {/* Title ,Price,Button  Div */}
      <div className='text-left'>
        <h3 className='text-2xl font-semibold'>{props.title}</h3>
        <p className='text-xl font-bold mt-4 mb-3'>₹ {props.price.toFixed(2)}</p>
        <Button content='Shop Now'/>
      </div>
    </div>
  )
}

export default Card
