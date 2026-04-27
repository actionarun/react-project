import React from 'react'
import { BiCameraMovie } from "react-icons/bi";
import { Link } from 'react-router-dom';

function Navbar() {
  
  return (
    <nav className='flex justify-between items-center p-4 shadow-md '>
      <Link to ="/" className='flex items-center'>🎬 Movie Search</Link>
      
    </nav>
  )
}

export default Navbar