import React from 'react'

const Banner = ({title ,bgImage}) => {
  return (
    <div>
      <div className='mt-25 rounded-xl flex justify-center items-center  bg-center bg-cover h-[50vh] w-full relative' style={{backgroundImage:`url(${bgImage})`}}>
        <h1 className='text-5xl text-zinc-800 p-5 font-bold bg-white rounded-xl'>{title}</h1>
        <div className='bg-black/20 absolute inset-0'></div>
      </div>
    </div>
  )
}

export default Banner
