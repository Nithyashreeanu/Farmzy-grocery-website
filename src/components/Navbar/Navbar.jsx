import React, { useEffect, useState } from 'react'
import { IoIosHeart } from "react-icons/io";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { IoSearchSharp } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb";
import { TbMenu3 } from "react-icons/tb";
import { Link } from 'react-router-dom';

const Navbar = () => {

const [ShowMenu, setShowMenu] = useState(false);
const [isScrolled, setIsScrolled] = useState(false);

const toggleMenu = () =>{
    setShowMenu(!ShowMenu);
}

useEffect(()=>{
const handleScroll = ()=>{
    setIsScrolled(window.scrollY > 10)
}
window.addEventListener('scroll', handleScroll);
return ()=> window.removeEventListener('scroll', handleScroll)
}, [])
  return (
   <header className={`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,.1)]' : ''}`}>
    <nav className=' max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center'>
   
   {/* Logo */}
    <Link to="/" className='text-3xl font-bold'>
        <span className='text-black'>far<span className='text-orange-600'>m</span>zy</span>
    </Link>

   { /* Desktop menu */}
   <ul className='md:flex items-center gap-x-15 hidden'>
    <li>
        <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600'>Home</a>
    </li>
     <li>
        <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600'>About Us</a>
    </li>
     <li>
        <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600'>Process</a>
    </li>
     <li>
        <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600'>Contact Us</a>
    </li>
   </ul>

   {/* Nav action */}
   <div className='flex items-center gap-x-5'>

{/* input field */}
<div className='md:flex p-1 border-2 border-black rounded-full hidden'>
<input type="text" name="text" id="text" placeholder='Search...' autoComplete='off' className='flex-1 h-[3vh] p-x-3 focus:outline-none'></input>
<button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-7 h-7 flex justify-center items-center rounded-full text-xl'>
    <IoSearchSharp />
    </button>
</div>
    <a href="#" className='text-zinc-800 text-2xl'>
        <IoIosHeart />
    </a>
      <a href="#" className='text-zinc-800 text-2xl'>
        <HiMiniShoppingBag />
    </a>


    {/* {Hamburger} */}
    <a href='#' className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
        {ShowMenu ? <TbMenu3 /> : <TbMenu2 />}
        </a>
   </div>


   {/* {Mobile menu} */}
     <ul className={`flex flex-col gap-y-12  bg-orange-500/15 backdrop-blur-xl shadow-xlrounded-lg p-10 items-center gap-x-15 md:hidden 
        absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${ShowMenu ? 'left-1/2' : ""}`}>
    <li>
        <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600'>Home</a>
    </li>
     <li>
        <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600'>About Us</a>
    </li>
     <li>
        <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600'>Process</a>
    </li>
     <li>
        <a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-600'>Contact Us</a>
    </li>

    <li className='flex p-1 border-2 border-black rounded-full md:hidden'>
<input type="text" name="text" id="text" placeholder='Search...' autoComplete='off' className='flex-1 h-[3vh] p-x-3 focus:outline-none'></input>
<button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-7 h-7 flex justify-center items-center rounded-full text-xl'>
    <IoSearchSharp />
    </button>
</li>
   </ul>
   </nav>
   </header>
  )
}

export default Navbar
