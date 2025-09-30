import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from 'react-icons/fa'
import VegetableBasket from '../../assets/basket-full-vegetables.png'
const Values = () => {

    const LeftValue = value.slice(0,2).map((item)=>{
        return(
            <div key={item.id} className='flex md:flex-row-reverse items-center gap-5'>
                <div className='flex'>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>
                <div className='md:text-right'>
                    <h3 className='text-2xl text-zinc-800 font-bold'>{item.title}</h3>
                    <p className='text-zinc-800 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })
    const RightValue = value.slice(2,4).map((item)=>{
        return(
            <div key={item.id} className='flex items-center gap-5'>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>
                <div className='text-left'>
                    <h3 className='text-2xl text-zinc-800 font-bold'>{item.title}</h3>
                    <p className='text-zinc-800 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })

  return (
    <section>
        <div className='max-w-[1400px] mx-auto py-20 px-10'>
            <Heading span='Our' content=" Values"/>
            <div className='flex md:gap-5 gap-15 mt-15 md:flex-row flex-col'>

                {/* Left Values */}
                <div className='md:min-h-100 flex flex-col justify-between gap-7'>
                    {LeftValue}
                </div>

                {/* Image Container */}
                <div className='md:w-1/2 hidden xl:block h-full mt-12'>
                    <img src={VegetableBasket} alt="" />
                </div>

                {/* Right Values */}
                <div className='md:min-h-100 flex flex-col justify-between gap-7'>
                    {RightValue}
                </div>
            </div>
        </div>
    </section>
  )
}

export default Values

const value = [
    {
        id:1,
        title:'Trust',
        para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur distinctio rem ipsam eius. Quas magni consequuntur ipsa nobis fugit tempora?',
        icon:<FaHeart/>
    },
    {
        id:2,
        title:'Always Fresh',
        para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur distinctio rem ipsam eius. Quas magni consequuntur ipsa nobis fugit tempora?',
        icon:<FaLeaf />,
    },
    {
        id:3,
        title:'Food Safty Shield',
        para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur distinctio rem ipsam eius. Quas magni consequuntur ipsa nobis fugit tempora?',
        icon:<FaShieldAlt/>,
    },
    {
        id:4,
        title:'100% Organic',
        para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur distinctio rem ipsam eius. Quas magni consequuntur ipsa nobis fugit tempora?',
        icon:<FaSeedling />,
    },
]