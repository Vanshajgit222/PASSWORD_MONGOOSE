
import { useState } from 'react'
import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white">
        <div className='mycontainer flex justify-between items-center px-4 py-5 h-14 '>
        {/* Left: Logo */}
        <div className=" logo font-bold text-whitw text-2xl">
                  <span className = 'text-green-700'> &lt; </span>
                  <span>Pass</span>
                  <span className = 'text-green-700'>OP / &gt; </span>
        </div>

        {/* Right: Navigation Links */}
        {/* <ul className="flex gap-4">
          <li><a className="hover:font-bold" href="#">Home</a></li>
          <li><a className="hover:font-bold" href="#">About</a></li>
          <li><a className="hover:font-bold" href="#">Contact</a></li>
        </ul> */}
      <button className='text-white bg-green-700 my-5 rounded-full flex
      justify-btween items-center'>
          <img className='invert w-10 p-1' src='/github.png' alt='github logo' />
          <span className='font-bold px-2'>Github</span>
      </button>
      </div>
    </nav>
  )
}

export default Navbar