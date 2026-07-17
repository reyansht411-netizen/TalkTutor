
import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import Navitems from './Navitems';

const Navbar = () => {
  return (
   <nav className="navbar">
        <Link href="/">
        <div className='flex item-centre gap-2.5 cursor-pointer'>
        <Image src="/images/logo.svg" 
        alt="logo" width={46} height={46} />
        </div>
        </Link>
        <div className="flex item-centre gap-8">   
            <Navitems />
             <p>Sign In</p>
            
        </div>
   </nav>
  )
}

export default Navbar