import React, { useEffect, useState, useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaShoppingCart, FaBars, FaRegTimesCircle } from "react-icons/fa";
import './navbar.css';
import { CartContext } from '../context/CartContext';

const navItems = [
  { path: "/", label: "Furniture" },
  { path: "/shop", label: "Shop" },
  { path: "/about", label: "About Us" },
  { path: "/contact", label: "Contact" }
];

const NavLinks = ({ onLinkClick }) => (
  <ul className="flex flex-col md:flex-row items-center md:space-x-8 gap-8">
    {navItems.map((item, index) => (
      <li key={index} onClick={onLinkClick}>
        <NavLink
          to={item.path}
          className={({ isActive }) =>
            isActive ? "text-amber-700 font-bold" : "hover:text-amber-700"
          }
        >
          {item.label}
        </NavLink>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartItems } = useContext(CartContext);


  const toggleMenu = () => setMenuOpen(prev => !prev);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition duration-300 ease-in-out ${scrolled ? 'bg-white shadow-md text-black' : 'bg-transparent text-white'}`}>
      <div className='container mx-auto'>
        <nav className='max-w-screen-2xl flex justify-between items-center text-center py-5 px-4 relative'>

          {/* Logo */}
          <Link to="/" className='font-bold text-xl z-50'>LOGO</Link>

          {/* Desktop menu */}
          <div className='hidden md:flex'>
            <NavLinks />
          </div>

          {/* Shopping cart */}
          <Link to="/cart" className='hidden md:block cursor-pointer relative'>
            <FaShoppingCart className='text-2xl' />
            <sup className='absolute top-0 -right-2 bg-amber-700 w-4 h-4 text-white rounded-full flex items-center justify-center'>{cartItems.length}</sup>
          </Link>

          {/* Mobile menu toggle */}
          <div className='md:hidden cursor-pointer text-2xl z-50' onClick={toggleMenu}>
            {menuOpen ? <FaRegTimesCircle /> : <FaBars />}
          </div>

          {/* Mobile menu */}
          <div className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-90 flex flex-col items-center justify-center space-y-8 text-white transform transition-transform duration-300 ease-in-out z-40 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <NavLinks onLinkClick={toggleMenu} />
          </div>

        </nav>
      </div>
    </header>
  );
};

export default Navbar;
