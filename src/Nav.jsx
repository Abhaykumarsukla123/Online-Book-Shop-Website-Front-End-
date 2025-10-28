
// import { Link } from 'react-router-dom'
// import Signout from './Signout'
// import { FaUserTie } from "react-icons/fa";
// import { LuBookPlus } from "react-icons/lu";

// import { BsFillCartPlusFill } from "react-icons/bs";

// export default function Nav({cart}) {
//   return (
//     <>
//     <nav className="bg-orange-900 rounded-md max-h-16 position-fixed mx-3">
      
//   <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
//     <div className="relative flex h-16 items-center justify-between">
//       <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
//         <div className="hidden sm:ml-6 sm:block">
       
//           <div className="flex space-x-4">
//           <div className="flex flex-shrink-0 items-center">
          
          
//                     </div>
                   
//             <div  className=" text-blue rounded-md  py-2 px-5 text-lg font-large mx-0 font-bold bg-orange-100" aria-current="page">Book Shop </div>
//             <Link to="/Home" className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md ml-44 px-4 py-2 my-2 text-sm font-medium">Home</Link>
//             <Link to="/About" className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-4 py-2 text-sm my-2 font-medium">About</Link>
//             <Link to="/Product" className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md  px-4 py-2 text-sm my-2 font-medium">Products</Link>
//             <Link to="/Contact" className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-4 py-2 text-sm my-2 font-medium">Contact</Link>

//             <Link to="/Slider" className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-4 py-2 text-sm my-2 font-medium">Author</Link>
//             {/* <Link to="/Error" className="text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-4 py-2 my-2 text-sm font-medium">Error</Link> */}
          
//           </div>
//         </div>
//       </div>
//       <div className='flex pr-10'>
        
//       <Link to="/CartList">
//       <BsFillCartPlusFill  className='h-7 w-7 text-white '/>
    
//       </Link> 
//       <div className='w-4 h-4 mb-2 pb-5 bg-red text-white  rounded-full'><p className='h-2'>{cart}</p></div>
//       </div>
     
//       <Signout/>
//       <div>
      
//            <Link to='/Login'>
//            <FaUserTie className='h-16 w-8 mb-0 relative text-white' />
           
//           </Link>
//           </div>
//         </div>
       
//       </div>
     
// </nav>
//     </>
//   )
// }



import { useState } from "react";
import { Link } from "react-router-dom";
import Signout from "./Signout";
import { FaUserTie } from "react-icons/fa";
import { LuBookPlus } from "react-icons/lu";
import { BsFillCartPlusFill } from "react-icons/bs";
import { HiOutlineMenu, HiX } from "react-icons/hi";

export default function Nav({ cart }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-orange-900 text-white shadow-md sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center text-lg font-bold bg-orange-100 text-orange-900 px-3 py-1 rounded-lg"
          >
            <LuBookPlus className="mr-2 h-5 w-5" />
            Book Shop
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link
              to="/Home"
              className="hover:text-orange-300 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/About"
              className="hover:text-orange-300 transition-colors"
            >
              About
            </Link>
            <Link
              to="/Product"
              className="hover:text-orange-300 transition-colors"
            >
              Products
            </Link>
            <Link
              to="/Contact"
              className="hover:text-orange-300 transition-colors"
            >
              Contact
            </Link>
            <Link
              to="/Slider"
              className="hover:text-orange-300 transition-colors"
            >
              Author
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-5">
            {/* Cart */}
            <Link to="/CartList" className="relative">
              <BsFillCartPlusFill className="h-7 w-7 text-white hover:text-orange-300" />
              {cart > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-xs text-white px-1.5 py-0.5 rounded-full">
                  {cart}
                </span>
              )}
            </Link>

            {/* Signout Button */}
            <Signout />

            {/* Login/User */}
            <Link to="/Login">
              <FaUserTie className="h-7 w-7 text-white hover:text-orange-300" />
            </Link>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <HiX className="h-7 w-7 text-white" />
              ) : (
                <HiOutlineMenu className="h-7 w-7 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-orange-800 px-4 py-3 space-y-2">
          <Link
            to="/Home"
            className="block hover:text-orange-300"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/About"
            className="block hover:text-orange-300"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            to="/Product"
            className="block hover:text-orange-300"
            onClick={() => setIsOpen(false)}
          >
            Products
          </Link>
          <Link
            to="/Contact"
            className="block hover:text-orange-300"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
          <Link
            to="/Slider"
            className="block hover:text-orange-300"
            onClick={() => setIsOpen(false)}
          >
            Author
          </Link>
        </div>
      )}
    </nav>
  );
}
