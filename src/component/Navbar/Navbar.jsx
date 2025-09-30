import React, { useEffect, useState } from 'react'
import { FaHeart } from "react-icons/fa";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { TbMenu3 } from "react-icons/tb";

import { TbMenu2 } from "react-icons/tb";
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [showMenu , setShowMenu] = useState(false);
    const [isScrolled , setScrolled] = useState(false);

    // Event for drop shadow in navbar after scroll 10px
    useEffect(()=>{
        const handleScroll = ()=>{
            setScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll',handleScroll);

        return ()=>{
            window.removeEventListener('scroll',handleScroll)
        }
    },[])

    // Function for toggle menu bar
    const toggleMenu = ()=>{
        setShowMenu(!showMenu);
    }

  return (
    <header className={`bg-white fixed top-0 right-0 left-0 ${ isScrolled ? 'shadow-lg' : ''} z-[100]`}>
        <nav  className='max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[10vh] items-center flex justify-between'>

            {/* Nav Logo */}
            <Link to="/" className='text-3xl font-semibold'>Gr<span className='text-orange-400'>O</span>cify</Link>
            {/* Nav menu */}
            <ul className='lg:flex gap-x-15 hidden'>
                <li><a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a></li>
                <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a></li>
                <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a></li>
                <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</a></li>
            </ul>

            {/* Nav Action */}
            <div className='flex items-center gap-x-8'>
                
                {/* Input */}
                <div className='lg:flex hidden p-1 border-2 border-orange-500 rounded-full'>
                    <input className='flex-1 h-[5vh] px-3 focus:outline-none'
                        id='text'
                        type="text"
                        placeholder='search...'
                        autoComplete='off'
                    />
                    <button className='bg-gradient-to-b from-white to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'><IoSearch/></button>
                </div>

                <a href="#" className='text-zinc-800 text-2xl '><FaHeart /></a>
                <a href="#" className='text-zinc-800 text-[28px] '><HiShoppingBag /></a>

                {/* Hamburgur */}
                <a href="#" className='text-zinc-800 font-bold text-3xl lg:hidden' onClick={toggleMenu}>{showMenu?<TbMenu3/>:<TbMenu2/>}</a>

                {/* Mobile Menu */}
                <ul className={`flex flex-col gap-y-15 items-center bg-orange-500/25 backdrop-blur-xl rounded-2xl p-10 absolute top-30 -left-full transform -translate-x-1/2 lg:hidden transition-all duration-700 ${showMenu ? 'left-1/2' : ''}`}>
                    <li><a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</a></li>
                    <li className='flex lg:hidden p-1 border-2 border-orange-500 rounded-full'>
                        <input className='flex-1 h-[5vh] px-3 focus:outline-none'
                            id='text'
                            type="text"
                            placeholder='search...'
                            autoComplete='off'
                        />
                        <button className='bg-gradient-to-b from-white to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'><IoSearch/></button>
                    </li>  
                </ul>

            </div>
        </nav>
    </header>
  )
}

export default Navbar
