import React from 'react'
import Grocery from '../../assets/grocery.png'
import Button from '../Button/Button'
const Hero = () => {
  return (
    <section>
        <div className='max-w-[1400px] mx-auto px-10 flex md:flex-row flex-col items-center justify-center pt-35 md:pt-27 h-[100vh] mb-13'>
            
            {/* hero content */}
            <div className='flex-1'>
                <span className='bg-orange-100 text-orange-500 font-semibold rounded-full text-lg py-2 px-5 cursor-pointer'>Export Best Quality..</span>
                <h1 className='md:text-5xl/19 lg:text-6xl/20 text-4xl/14 mt-4 font-bold'>Tasty Organic <span className='text-orange-500'> Fruits </span>&<span className='text-orange-500'> Veggies </span> <br />In Your City</h1>
                <p className='text-zinc-800 md:text-lg text-[14px] max-w-[530px] my-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur distinctio rem ipsam eius. Quas magni consequuntur ipsa nobis fugit tempora?</p>
                <Button content="Shop Now"/>
            </div>

            {/* hero image */}
            <div className="w-[70%] sm:w-[60%] md:w-[85%] lg:w-[90%] pt-5 object-contain flex-1">
                <img src={Grocery} alt="" />
            </div>
        </div>
    </section>
  )
}

export default Hero
