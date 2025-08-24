import React from 'react'
import Link from 'next/link';
const Navbar = () => {
  return (
    <div className='flex bg-blue-400 text-lg text black p-3 justify-between'>
      <Link href="/">Home Page</Link>
      <Link href="stock/">Our Stock</Link>
      <Link href="about-us/">About US</Link>
      <Link href="Contact-us/">Contact US</Link>  
    </div>
  )
}

export default Navbar