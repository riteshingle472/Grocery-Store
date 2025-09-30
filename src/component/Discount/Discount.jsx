import React from 'react'
import Button from '../Button/Button'
import FreshFruits from '../../assets/fresh-fruits.png'
const Discount = () => {
  return (
    <section className='bg-zinc-100 bg-right bg-contain bg-no-repeat' style={{backgroundImage:`url(${FreshFruits})`}}>
        <div className='xl:bg-transparent bg-zinc-100 py-20 px-10 max-w-[1400px] mx-auto flex md:flex-row flex-col'>
            <span className='md:text-9xl text-5xl text-orange-500 font-black transform md:rotate-270 md:self-center'>20%</span>
            <div className='max-w-[700px]'>
                <h3 className='font-bold text-zinc-800 text-4xl md:text-7xl'>First Order Discount</h3>
                <p className='text-zinc-800 mt-5 mb-5 text-xs md:text-2xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo necessitatibus aspernatur nisi reprehenderit provident voluptates accusamus obcaecati nemo soluta quisquam! Eveniet reiciendis officia rem adipisci beatae eius optio quod voluptatem.</p>
                <Button content='Get a Discount'/>
            </div>
        </div>
    </section>
  )
}

export default Discount
